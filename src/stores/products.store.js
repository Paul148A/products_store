import { defineStore } from "pinia";
import { CoreService } from "../services/core/core.service";

export const useProductsStore = defineStore("products", {
  state: () => ({
    products: [],
    product: null,
  }),
  actions: {
    setProducts(products) {
      this.products = Array.isArray(products) ? products : [];
    },
    setProduct(product) {
      this.product = product;
    },

    async fetchProducts() {
      try {
        const response = await CoreService.getProducts();

        if (response.status === 200) {
          const productsList = response.data.products || response.data;
          this.setProducts(productsList);
          return { success: true, data: productsList };
        }
        return { success: false, error: 'Error al cargar productos' };
      } catch (error) {
        console.error('Ocurrio un error al recolectar los productos', error);
        return { success: false, error };
      }
    },

    async addProduct(productData) {
      try {
        const response = await CoreService.createProduct(productData);

        if (response.status === 201 || response.status === 200) {
          const newProduct = {
            ...response.data,
            id: response.data.id || this.nextId++,
            thumbnail: productData.thumbnail || 'https://via.placeholder.com/150',
            images: [productData.thumbnail || 'https://via.placeholder.com/150']
          };
          if (Array.isArray(this.products)) {
            this.products.unshift(newProduct);
          }
          return { success: true, data: newProduct };
        }
        return { success: false, error: 'Error al crear producto' };
      } catch (error) {
        return { success: false, error };
      }
    },

    async updateProduct(id, updatedProduct) {
      try {
        const response = await CoreService.updateProduct(id, updatedProduct);

        if (response.status === 200) {
          if (Array.isArray(this.products)) {
            const numericId = parseInt(id);
            let index = this.products.findIndex(p => p.id == id);
            if (index !== -1) {
              this.products[index] = {
                ...this.products[index],
                ...updatedProduct,
                id: this.products[index].id 
              };

              return { success: true, data: this.products[index] };
            } else {

              const newProduct = {
                ...updatedProduct,
                id: numericId,
                thumbnail: updatedProduct.thumbnail || 'https://via.placeholder.com/150',
                images: [updatedProduct.thumbnail || 'https://via.placeholder.com/150']
              };
              this.products.unshift(newProduct);

              return { success: true, data: newProduct };
            }
          }
          return { success: false, error: 'Products array is not initialized' };
        }
        return { success: false, error: 'Error al actualizar producto' };
      } catch (error) {
        return { success: false, error };
      }
    },
    async removeProduct(id) {
      try {
        const response = await CoreService.deleteProduct(id);
        if (response.status === 200 || response.status === 204) {
          if (Array.isArray(this.products)) {
            const numericId = parseInt(id);
            this.products = this.products.filter(p => parseInt(p.id) !== numericId);
          }
          return { success: true };
        }
        return { success: false, error: 'Error al eliminar producto' };
      } catch (error) {
        return { success: false, error };
      }
    }
  }
});