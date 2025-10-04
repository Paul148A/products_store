<script setup>
import { onMounted, ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUIStore } from '../../stores/ui.store'
import { CoreService } from '../../services/core/core.service'
import { useProductsStore } from '../../stores/products.store'

const route = useRoute()
const router = useRouter()
const uiStore = useUIStore()
const productsStore = useProductsStore()

const isEditMode = computed(() => !!route.query.id)
const formTitle = computed(() => isEditMode.value ? 'Editar Producto' : 'Nuevo Producto')

const form = ref({
    title: '',
    category: '',
    price: null,
    stock: null,
    rating: 0,
    thumbnail: ''
})

const formRef = ref(null)
const valid = ref(false)

const rules = {
    title: [
        v => !!v || 'El título es requerido',
        v => v.length >= 3 || 'El título debe tener al menos 3 caracteres'
    ],
    category: [
        v => !!v || 'La categoría es requerida'
    ],
    price: [
        v => v !== null && v !== '' || 'El precio es requerido',
        v => v > 0 || 'El precio debe ser mayor a 0'
    ],
    stock: [
        v => v !== null && v !== '' || 'El stock es requerido',
        v => v >= 0 || 'El stock no puede ser negativo',
        v => Number.isInteger(Number(v)) || 'El stock debe ser un número entero'
    ],
    rating: [
        v => v >= 0 || 'El rating no puede ser negativo',
        v => v <= 5 || 'El rating no puede ser mayor a 5'
    ],
    thumbnail: [
        v => !!v || 'La URL de la imagen es requerida',
        v => {
            try {
                new URL(v)
                return true
            } catch {
                return 'Debe ser una URL válida'
            }
        }
    ]
}

const categories = ref([
    'beauty',
    'fragrances',
    'furniture',
    'groceries',
    'home-decoration',
    'kitchen-accessories',
    'laptops',
    'mens-shirts',
    'mens-shoes',
    'mens-watches',
    'mobile-accessories',
    'motorcycle',
    'skin-care',
    'smartphones',
    'sports-accessories',
    'sunglasses',
    'tablets',
    'tops',
    'vehicle',
    'womens-bags',
    'womens-dresses',
    'womens-jewellery',
    'womens-shoes',
    'womens-watches'
])

const goBack = () => {
    router.push({ name: 'ProductList' })
}

const loadProduct = async (id) => {
    uiStore.showLoader()
    try {
        const response = await CoreService.getProductById(id)
        if (response.status === 200) {
            const product = response.data
            form.value = {
                title: product.title,
                category: product.category,
                price: product.price,
                stock: product.stock,
                rating: product.rating,
                thumbnail: product.thumbnail
            }
        } else {
            uiStore.showAlert('Error al cargar el producto.', 'error')
            goBack()
        }
    } catch (error) {
        console.error(error)
        uiStore.showAlert('Error al cargar el producto.', 'error')
        goBack()
    } finally {
        uiStore.hideLoader()
    }
}

const submitForm = async () => {
    const { valid: isValid } = await formRef.value.validate()

    if (!isValid) {
        uiStore.showAlert('Por favor, completa todos los campos correctamente.', 'warning')
        return
    }

    uiStore.showLoader()
    try {
        let result

        if (isEditMode.value) {
            result = await productsStore.updateProduct(route.query.id, form.value)

            if (result.success) {
                uiStore.showAlert('Producto actualizado exitosamente.', 'success')
                router.push({ name: 'ProductList' })
            } else {
                uiStore.showAlert('Error al actualizar el producto.', 'error')
            }
        } else {
            result = await productsStore.addProduct(form.value)

            if (result.success) {
                uiStore.showAlert('Producto creado exitosamente.', 'success')
                router.push({ name: 'ProductList' })
            } else {
                uiStore.showAlert('Error al crear el producto.', 'error')
            }
        }
    } catch (error) {
        console.error(error)
        uiStore.showAlert(
            isEditMode.value ? 'Error al actualizar el producto.' : 'Error al crear el producto.',
            'error'
        )
    } finally {
        uiStore.hideLoader()
    }
}

const resetForm = () => {
    formRef.value.reset()
}

onMounted(() => {
    if (isEditMode.value) {
        loadProduct(route.query.id)
    }
})
</script>

<template>
    <br>
    <br>
    <v-container fluid>
        <v-row class="mb-4">
            <v-col cols="12">
                <v-card flat>
                    <v-card-title class="d-flex justify-space-between align-center">
                        <div class="d-flex align-center">
                            <v-icon class="mr-3" size="large">
                                {{ isEditMode ? 'mdi-pencil-box' : 'mdi-plus-box' }}
                            </v-icon>
                            <h1 class="text-h4">{{ formTitle }}</h1>
                        </div>
                        <v-btn variant="outlined" prepend-icon="mdi-arrow-left" @click="goBack">
                            Volver
                        </v-btn>
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>

        <v-row>
            <v-col cols="12" md="8" offset-md="2">
                <v-card elevation="2">
                    <v-card-text>
                        <v-form ref="formRef" v-model="valid" @submit.prevent="submitForm">
                            <v-row>
                                <v-col cols="12">
                                    <v-text-field v-model="form.title" label="Título del producto *"
                                        prepend-inner-icon="mdi-format-title" variant="outlined" :rules="rules.title"
                                        required></v-text-field>
                                </v-col>

                                <v-col cols="12" md="6">
                                    <v-autocomplete v-model="form.category" :items="categories" label="Categoría *"
                                        prepend-inner-icon="mdi-tag" variant="outlined" :rules="rules.category"
                                        required></v-autocomplete>
                                </v-col>

                                <v-col cols="12" md="6">
                                    <v-text-field v-model.number="form.price" label="Precio *"
                                        prepend-inner-icon="mdi-currency-usd" variant="outlined" type="number"
                                        step="0.01" min="0" :rules="rules.price" required></v-text-field>
                                </v-col>

                                <v-col cols="12" md="6">
                                    <v-text-field v-model.number="form.stock" label="Stock *"
                                        prepend-inner-icon="mdi-package-variant" variant="outlined" type="number"
                                        min="0" :rules="rules.stock" required></v-text-field>
                                </v-col>

                                <v-col cols="12" md="6">
                                    <v-text-field v-model.number="form.rating" label="Rating (0-5)"
                                        prepend-inner-icon="mdi-star" variant="outlined" type="number" step="0.1"
                                        min="0" max="5" :rules="rules.rating">
                                        <template v-slot:append-inner>
                                            <v-rating v-model="form.rating" color="amber" density="compact"
                                                half-increments size="small" hover></v-rating>
                                        </template>
                                    </v-text-field>
                                </v-col>

                                <v-col cols="12">
                                    <v-text-field v-model="form.thumbnail" label="URL de la imagen *"
                                        prepend-inner-icon="mdi-image" variant="outlined" :rules="rules.thumbnail"
                                        required></v-text-field>
                                </v-col>

                                <v-col cols="12" v-if="form.thumbnail">
                                    <v-card variant="outlined">
                                        <v-card-subtitle>Vista previa de la imagen</v-card-subtitle>
                                        <v-card-text class="d-flex justify-center">
                                            <v-img :src="form.thumbnail" max-width="300" max-height="300"
                                                class="rounded-lg">
                                                <template v-slot:placeholder>
                                                    <v-row class="fill-height ma-0" align="center" justify="center">
                                                        <v-progress-circular indeterminate
                                                            color="primary"></v-progress-circular>
                                                    </v-row>
                                                </template>
                                                <template v-slot:error>
                                                    <v-row class="fill-height ma-0" align="center" justify="center">
                                                        <v-icon size="64" color="error">mdi-image-broken</v-icon>
                                                    </v-row>
                                                </template>
                                            </v-img>
                                        </v-card-text>
                                    </v-card>
                                </v-col>
                            </v-row>

                            <v-divider class="my-6"></v-divider>

                            <v-row>
                                <v-col cols="12" class="d-flex justify-end ga-3">
                                    <v-btn variant="outlined" prepend-icon="mdi-refresh" @click="resetForm">
                                        Limpiar
                                    </v-btn>
                                    <v-btn variant="outlined" prepend-icon="mdi-cancel" @click="goBack">
                                        Cancelar
                                    </v-btn>
                                    <v-btn color="primary" type="submit" prepend-icon="mdi-content-save"
                                        :disabled="!valid">
                                        {{ isEditMode ? 'Actualizar' : 'Guardar' }}
                                    </v-btn>
                                </v-col>
                            </v-row>
                        </v-form>
                    </v-card-text>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
    <br>
    <br>
</template>

<style scoped></style>