<script setup>
import { onMounted, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUIStore } from '../../stores/ui.store'
import { useProductsStore } from '../../stores/products.store'

const router = useRouter()
const uiStore = useUIStore()
const productsStore = useProductsStore()

const searchTerm = ref('')
const page = ref(1)
const itemsPerPage = ref(5)

const products = computed(() => productsStore.products)

const deleteDialog = ref(false)
const productToDelete = ref(null)

const filteredProducts = computed(() => {
  if (!searchTerm.value) return products.value
  
  const term = searchTerm.value.toLowerCase()
  return products.value.filter(product => 
    product.title?.toLowerCase().includes(term) ||
    product.category?.toLowerCase().includes(term) ||
    product.brand?.toLowerCase().includes(term)
  )
})

const headers = [
  { title: 'Imagen', key: 'thumbnail', align: 'center', sortable: false },
  { title: 'Título', key: 'title', align: 'start', sortable: true },
  { title: 'Categoría', key: 'category', align: 'start', sortable: true },
  { title: 'Precio', key: 'price', align: 'end', sortable: true },
  { title: 'Rating', key: 'rating', align: 'center', sortable: true },
  { title: 'Stock', key: 'stock', align: 'center', sortable: true },
  { title: 'Acciones', key: 'actions', align: 'center', sortable: false },
]

const getStockColor = (stock) => {
  if (stock > 50) return 'success'
  if (stock > 10) return 'warning'
  return 'error'
}

const viewDetails = (id) => {
  router.push({ name: 'ProductDetails', params: { id } })
}

const editProduct = (id) => {
  router.push({ name: 'ProductForm', query: { id } })
}

const createProduct = () => {
  router.push({ name: 'ProductForm' })
}

const openDeleteDialog = (product) => {
  productToDelete.value = product
  deleteDialog.value = true
}

const closeDeleteDialog = () => {
  deleteDialog.value = false
  productToDelete.value = null
}

const confirmDelete = async () => {
  if (!productToDelete.value) return

  uiStore.showLoader()
  try {
    const result = await productsStore.removeProduct(productToDelete.value.id)
    
    if (result.success) {
      uiStore.showAlert('Producto eliminado exitosamente.', 'success')
      closeDeleteDialog()
    } else {
      uiStore.showAlert('Error al eliminar el producto.', 'error')
    }
  } catch (error) {
    console.error(error)
    uiStore.showAlert('Error al eliminar el producto.', 'error')
  } finally {
    uiStore.hideLoader()
  }
}

onMounted(async () => {
  uiStore.showLoader()
  try {
    const result = await productsStore.fetchProducts()
    if (!result.success) {
      uiStore.showAlert('Error al cargar los productos.', 'error')
    }
  } catch (error) {
    console.error(error)
    uiStore.showAlert('Error al cargar los productos.', 'error')
  } finally {
    uiStore.hideLoader()
  }
})
</script>

<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <v-card flat class="mb-4">
          <v-card-title class="d-flex justify-space-between align-center">
            <h1 class="text-h4">Lista de Productos</h1>
            <v-btn 
              color="primary" 
              prepend-icon="mdi-plus"
              @click="createProduct"
            >
              Nuevo Producto
            </v-btn>
          </v-card-title>
        </v-card>

        <v-card elevation="2">
          <v-card-title>
            <v-text-field
              v-model="searchTerm"
              prepend-inner-icon="mdi-magnify"
              label="Buscar productos"
              single-line
              hide-details
              clearable
              variant="outlined"
              density="comfortable"
              class="mb-4"
            ></v-text-field>
          </v-card-title>

          <v-data-table
            :headers="headers"
            :items="filteredProducts"
            :items-per-page="itemsPerPage"
            v-model:page="page"
            class="elevation-0"
          >
            <template v-slot:item.thumbnail="{ item }">
              <v-avatar size="50" rounded="lg" class="my-2">
                <v-img 
                  :src="item.thumbnail" 
                  :alt="item.title"
                  cover
                ></v-img>
              </v-avatar>
            </template>

            <template v-slot:item.title="{ item }">
              <div class="text-subtitle-2 font-weight-medium">
                {{ item.title }}
              </div>
            </template>

            <template v-slot:item.category="{ item }">
              <v-chip 
                size="small"
                color="primary"
                variant="tonal"
              >
                {{ item.category }}
              </v-chip>
            </template>

            <template v-slot:item.price="{ item }">
              <span class="text-success font-weight-bold">
                ${{ item.price.toFixed(2) }}
              </span>
            </template>

            <template v-slot:item.rating="{ item }">
              <div class="d-flex align-center justify-center">
                <v-icon color="amber" size="small" class="mr-1">
                  mdi-star
                </v-icon>
                <span class="text-body-2 font-weight-medium">
                  {{ item.rating.toFixed(1) }}
                </span>
              </div>
            </template>

            <template v-slot:item.stock="{ item }">
              <v-chip 
                :color="getStockColor(item.stock)"
                size="small"
                variant="flat"
              >
                {{ item.stock }}
              </v-chip>
            </template>

            <template v-slot:item.actions="{ item }">
              <div class="d-flex justify-center ga-2">
                <v-tooltip text="Ver detalles" location="top">
                  <template v-slot:activator="{ props }">
                    <v-btn
                      v-bind="props"
                      icon="mdi-eye"
                      size="small"
                      variant="tonal"
                      color="info"
                      @click="viewDetails(item.id)"
                    ></v-btn>
                  </template>
                </v-tooltip>

                <v-tooltip text="Editar" location="top">
                  <template v-slot:activator="{ props }">
                    <v-btn
                      v-bind="props"
                      icon="mdi-pencil"
                      size="small"
                      variant="tonal"
                      color="warning"
                      @click="editProduct(item.id)"
                    ></v-btn>
                  </template>
                </v-tooltip>

                <v-tooltip text="Eliminar" location="top">
                  <template v-slot:activator="{ props }">
                    <v-btn
                      v-bind="props"
                      icon="mdi-delete"
                      size="small"
                      variant="tonal"
                      color="error"
                      @click="openDeleteDialog(item)"
                    ></v-btn>
                  </template>
                </v-tooltip>
              </div>
            </template>

            <template v-slot:no-data>
              <v-empty-state
                headline="No hay productos"
                title="No se encontraron productos"
                text="Intenta ajustar los filtros de búsqueda o crea un nuevo producto."
                icon="mdi-package-variant"
              >
                <template v-slot:actions>
                  <v-btn 
                    color="primary"
                    @click="createProduct"
                  >
                    Crear Producto
                  </v-btn>
                </template>
              </v-empty-state>
            </template>

            <template v-slot:bottom>
              <v-divider></v-divider>
              <div class="text-center pa-4">
                <v-pagination
                  v-model="page"
                  :length="Math.ceil(filteredProducts.length / itemsPerPage)"
                  :total-visible="7"
                  rounded="circle"
                ></v-pagination>
              </div>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>

    <v-dialog
      v-model="deleteDialog"
      max-width="500"
      persistent
    >
      <v-card>
        <v-card-title class="text-h5 bg-error text-white d-flex align-center">
          <v-icon class="mr-2">mdi-alert-circle</v-icon>
          Confirmar Eliminación
        </v-card-title>

        <v-card-text class="pt-6">
          <div class="text-center mb-4">
            <v-icon size="64" color="error">mdi-delete-alert</v-icon>
          </div>
          
          <p class="text-h6 text-center mb-2">
            ¿Estás seguro de que deseas eliminar este producto?
          </p>

          <v-alert
            v-if="productToDelete"
            type="warning"
            variant="tonal"
            class="mt-4"
          >
            <div class="d-flex align-center">
              <v-avatar size="50" rounded class="mr-3">
                <v-img :src="productToDelete.thumbnail" :alt="productToDelete.title"></v-img>
              </v-avatar>
              <div>
                <div class="font-weight-bold">{{ productToDelete.title }}</div>
                <div class="text-caption">{{ productToDelete.category }} - ${{ productToDelete.price }}</div>
              </div>
            </div>
          </v-alert>

          <p class="text-body-2 text-center text-grey-darken-1 mt-4">
            Esta acción no se puede deshacer.
          </p>
        </v-card-text>

        <v-card-actions class="px-6 pb-6">
          <v-spacer></v-spacer>
          <v-btn
            variant="outlined"
            @click="closeDeleteDialog"
          >
            Cancelar
          </v-btn>
          <v-btn
            color="error"
            variant="flat"
            prepend-icon="mdi-delete"
            @click="confirmDelete"
          >
            Eliminar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<style scoped>
.text-success {
  color: rgb(var(--v-theme-success));
}
</style>