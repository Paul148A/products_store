import  api  from '../api/api'

export const CoreService = {
    async getProducts() {
        try {
            const token = JSON.parse(localStorage.getItem('token'))?.accessToken
            if (!token) {
                throw new Error('No token found')
            }
            const response = await api.get('/products?limit=20', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            if (response.status !== 200) {
                return {
                    data: null,
                    status: response.status,
                }
            }
            return {
                data: response.data,
                status: response.status,
            }
        }
        catch (error) {
            throw new Error('Error fetching products'+ error)
        }
    },

    async getProductById(id) {
        try {
            const token = JSON.parse(localStorage.getItem('token'))?.accessToken
            if (!token) {
                throw new Error('No token found')
            }
            const response = await api.get(`/products/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            if (response.status !== 200) {
                return {
                    data: null,
                    status: response.status,
                }
            }
            return {
                data: response.data,
                status: response.status,
            }
        }
        catch (error) {
            throw new Error('Error fetching product by ID: ' + error)
        }
    },

    async createProduct(productData) {
        try {
            const token = JSON.parse(localStorage.getItem('token'))?.accessToken
            if (!token) {
                throw new Error('No token found')
            }
            const response = await api.post('/products/add', productData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            if (response.status !== 201 && response.status !== 200) {
                return {
                    data: null,
                    status: response.status,
                }
            }
            return {
                data: response.data,
                status: response.status,
            }
        }
        catch (error) {
            throw new Error('Error creating product: ' + error)
        }
    },
    async updateProduct(id, productData) {
        try {
            const token = JSON.parse(localStorage.getItem('token'))?.accessToken
            if (!token) {
                throw new Error('No token found')
            }
            const response = await api.put(`/products/${id}`, productData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            if (response.status !== 200) {
                return {
                    data: null,
                    status: response.status,
                }
            }
            return {
                data: response.data,
                status: response.status,
            }
        }
        catch (error) {
            throw new Error('Error updating product: ' + error)
        }
    },

    async deleteProduct(id) {
        try {
            const token = JSON.parse(localStorage.getItem('token'))?.accessToken
            if (!token) {
                throw new Error('No token found')
            }
            const response = await api.delete(`/products/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            if (response.status !== 200) {
                return {
                    data: null,
                    status: response.status,
                }
            }
            return {
                data: response.data,
                status: response.status,
            }
        }
        catch (error) {
            throw new Error('Error deleting product: ' + error)
        }
    }
}