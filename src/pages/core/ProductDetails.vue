<script setup>
import { onMounted, ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUIStore } from '../../stores/ui.store'
import { CoreService } from '../../services/core/core.service'

const route = useRoute()
const router = useRouter()
const uiStore = useUIStore()

const product = ref(null)
const selectedImage = ref(0)

const productId = computed(() => route.params.id)

const discountedPrice = computed(() => {
  if (!product.value) return 0
  const discount = product.value.price * (product.value.discountPercentage / 100)
  return (product.value.price - discount).toFixed(2)
})

const getStockStatus = computed(() => {
  if (!product.value) return { text: '', color: '' }
  const stock = product.value.stock
  if (stock > 50) return { text: 'En Stock', color: 'success' }
  if (stock > 10) return { text: 'Stock Limitado', color: 'warning' }
  if (stock > 0) return { text: 'Últimas Unidades', color: 'error' }
  return { text: 'Agotado', color: 'grey' }
})

const goBack = () => {
  router.push({ name: 'ProductList' })
}

const editProduct = () => {
  router.push({ name: 'ProductForm', query: { id: productId.value } })
}

onMounted(async () => {
  uiStore.showLoader()
  try {
    const response = await CoreService.getProductById(productId.value)
    if (response.status === 200) {
      product.value = response.data
      selectedImage.value = 0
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
})
</script>

<template>
    <br>
    <br>
  <v-container fluid v-if="product">
    <v-row class="mb-4">
      <v-col cols="12">
        <div class="d-flex justify-space-between align-center">
          <v-breadcrumbs
            :items="[
              { title: 'Productos', to: { name: 'ProductList' } },
              { title: product.title, disabled: true }
            ]"
          >
            <template v-slot:prepend>
              <v-icon size="small">mdi-home</v-icon>
            </template>
          </v-breadcrumbs>
          
          <div class="d-flex ga-2">
            <v-btn
              color="primary"
              prepend-icon="mdi-pencil"
              @click="editProduct"
            >
              Editar
            </v-btn>
            <v-btn
              variant="outlined"
              prepend-icon="mdi-arrow-left"
              @click="goBack"
            >
              Volver
            </v-btn>
          </div>
        </div>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="6">
        <v-card elevation="2">
          <v-card-text>
            <v-img
              :src="product.images[selectedImage] || product.thumbnail"
              :alt="product.title"
              height="400"
              cover
              class="rounded-lg mb-4"
            >
              <template v-slot:placeholder>
                <v-row class="fill-height ma-0" align="center" justify="center">
                  <v-progress-circular indeterminate color="primary"></v-progress-circular>
                </v-row>
              </template>
            </v-img>

            <v-row v-if="product.images.length > 1" dense>
              <v-col
                v-for="(image, index) in product.images"
                :key="index"
                cols="3"
              >
                <v-card
                  :class="['thumbnail-card', { 'selected': selectedImage === index }]"
                  @click="selectedImage = index"
                  hover
                >
                  <v-img
                    :src="image"
                    :alt="`${product.title} - ${index + 1}`"
                    aspect-ratio="1"
                    cover
                  ></v-img>
                </v-card>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card elevation="2">
          <v-card-text>
            <div class="mb-4">
              <h1 class="text-h4 mb-2">{{ product.title }}</h1>
              <div class="d-flex align-center ga-4">
                <v-rating
                  :model-value="product.rating"
                  color="amber"
                  density="compact"
                  half-increments
                  readonly
                  size="small"
                ></v-rating>
                <span class="text-body-2 text-grey-darken-1">
                  {{ product.rating }} ({{ product.reviews?.length || 0 }} reseñas)
                </span>
              </div>
            </div>

            <v-divider class="my-4"></v-divider>

            <div class="mb-4">
              <div class="d-flex align-center ga-3">
                <span class="text-h3 text-success font-weight-bold">
                  ${{ discountedPrice }}
                </span>
                <v-chip
                  v-if="product.discountPercentage > 0"
                  color="error"
                  size="small"
                >
                  -{{ product.discountPercentage.toFixed(0) }}%
                </v-chip>
              </div>
              <span
                v-if="product.discountPercentage > 0"
                class="text-body-2 text-decoration-line-through text-grey"
              >
                Precio original: ${{ product.price.toFixed(2) }}
              </span>
            </div>

            <div class="mb-4">
              <h3 class="text-h6 mb-2">Descripción</h3>
              <p class="text-body-1">{{ product.description }}</p>
            </div>

            <v-divider class="my-4"></v-divider>

            <v-row dense class="mb-4">
              <v-col cols="6">
                <div class="detail-item">
                  <v-icon color="grey" size="small" class="mr-2">mdi-tag</v-icon>
                  <span class="text-grey-darken-1">Categoría:</span>
                  <v-chip size="small" color="primary" class="ml-2">
                    {{ product.category }}
                  </v-chip>
                </div>
              </v-col>
              <v-col cols="6">
                <div class="detail-item">
                  <v-icon color="grey" size="small" class="mr-2">mdi-package-variant</v-icon>
                  <span class="text-grey-darken-1">Stock:</span>
                  <v-chip
                    :color="getStockStatus.color"
                    size="small"
                    class="ml-2"
                  >
                    {{ product.stock }} - {{ getStockStatus.text }}
                  </v-chip>
                </div>
              </v-col>
              <v-col cols="6" v-if="product.brand">
                <div class="detail-item">
                  <v-icon color="grey" size="small" class="mr-2">mdi-domain</v-icon>
                  <span class="text-grey-darken-1">Marca:</span>
                  <span class="font-weight-medium ml-2">{{ product.brand }}</span>
                </div>
              </v-col>
              <v-col cols="6">
                <div class="detail-item">
                  <v-icon color="grey" size="small" class="mr-2">mdi-identifier</v-icon>
                  <span class="text-grey-darken-1">SKU:</span>
                  <span class="font-weight-medium ml-2">{{ product.sku }}</span>
                </div>
              </v-col>
            </v-row>

            <div v-if="product.tags?.length" class="mb-4">
              <h3 class="text-subtitle-2 mb-2">Etiquetas</h3>
              <v-chip
                v-for="tag in product.tags"
                :key="tag"
                size="small"
                variant="outlined"
                class="mr-2"
              >
                {{ tag }}
              </v-chip>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12" md="6">
        <v-card elevation="2">
          <v-card-title class="bg-green">
            <v-icon class="mr-2">mdi-information-outline</v-icon>
            Especificaciones
          </v-card-title>
          <v-card-text>
            <v-list density="compact">
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon>mdi-weight</v-icon>
                </template>
                <v-list-item-title>Peso</v-list-item-title>
                <v-list-item-subtitle>{{ product.weight }} kg</v-list-item-subtitle>
              </v-list-item>

              <v-list-item v-if="product.dimensions">
                <template v-slot:prepend>
                  <v-icon>mdi-ruler</v-icon>
                </template>
                <v-list-item-title>Dimensiones</v-list-item-title>
                <v-list-item-subtitle>
                  {{ product.dimensions.width }} x {{ product.dimensions.height }} x {{ product.dimensions.depth }} cm
                </v-list-item-subtitle>
              </v-list-item>

              <v-list-item>
                <template v-slot:prepend>
                  <v-icon>mdi-shield-check</v-icon>
                </template>
                <v-list-item-title>Garantía</v-list-item-title>
                <v-list-item-subtitle>{{ product.warrantyInformation }}</v-list-item-subtitle>
              </v-list-item>

              <v-list-item>
                <template v-slot:prepend>
                  <v-icon>mdi-truck-delivery</v-icon>
                </template>
                <v-list-item-title>Envío</v-list-item-title>
                <v-list-item-subtitle>{{ product.shippingInformation }}</v-list-item-subtitle>
              </v-list-item>

              <v-list-item>
                <template v-slot:prepend>
                  <v-icon>mdi-package-variant-closed</v-icon>
                </template>
                <v-list-item-title>Pedido mínimo</v-list-item-title>
                <v-list-item-subtitle>{{ product.minimumOrderQuantity }} unidades</v-list-item-subtitle>
              </v-list-item>

              <v-list-item>
                <template v-slot:prepend>
                  <v-icon>mdi-keyboard-return</v-icon>
                </template>
                <v-list-item-title>Política de devolución</v-list-item-title>
                <v-list-item-subtitle>{{ product.returnPolicy }}</v-list-item-subtitle>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card elevation="2">
          <v-card-title class="bg-green">
            <v-icon class="mr-2">mdi-comment-multiple</v-icon>
            Reseñas ({{ product.reviews?.length || 0 }})
          </v-card-title>
          <v-card-text>
            <div v-if="product.reviews?.length > 0">
              <v-list>
                <template v-for="(review, index) in product.reviews" :key="index">
                  <v-list-item>
                    <template v-slot:prepend>
                      <v-avatar color="primary">
                        <span class="text-white">{{ review.reviewerName[0] }}</span>
                      </v-avatar>
                    </template>
                    <v-list-item-title>{{ review.reviewerName }}</v-list-item-title>
                    <v-list-item-subtitle>
                      <v-rating
                        :model-value="review.rating"
                        color="amber"
                        density="compact"
                        size="x-small"
                        readonly
                        class="mb-1"
                      ></v-rating>
                      <div>{{ review.comment }}</div>
                      <div class="text-caption text-grey">
                        {{ new Date(review.date).toLocaleDateString() }}
                      </div>
                    </v-list-item-subtitle>
                  </v-list-item>
                  <v-divider v-if="index < product.reviews.length - 1"></v-divider>
                </template>
              </v-list>
            </div>
            <v-empty-state
              v-else
              headline="Sin reseñas"
              title="Este producto aún no tiene reseñas"
              text="Sé el primero en dejar una reseña"
              icon="mdi-comment-off-outline"
            ></v-empty-state>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>

  <v-container v-else class="text-center">
    <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
  </v-container>
</template>

<style scoped>
.thumbnail-card {
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.3s;
}

.thumbnail-card.selected {
  border-color: rgb(var(--v-theme-primary));
}

.thumbnail-card:hover {
  opacity: 0.8;
}

.detail-item {
  display: flex;
  align-items: center;
  padding: 8px 0;
}

.text-success {
  color: rgb(var(--v-theme-success));
}
</style>