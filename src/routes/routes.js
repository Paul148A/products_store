import { createRouter, createWebHistory } from "vue-router";
import Login from "../pages/auth/Login.vue";
import Home from "../pages/core/Home.vue";
import Unauthorized from "../pages/auth/unauthorized.vue";
import ProductList from "../pages/core/ProductList.vue";
import ProductDetails from "../pages/core/ProductDetails.vue";
import ProductForm from "../pages/core/ProductForm.vue";
import Layout from "../layout/Layout.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            name: "Login",
            component: Login,
        },
        {
            path: "/unauthorized",
            name: "Unauthorized",
            component: Unauthorized,
        },
        {
            path: "/",
            component: Layout,
            children: [
                {
                    path: "",
                    redirect: "/home"
                },
                {
                    path: "home",
                    name: "Home",
                    component: Home,
                },
                {
                    path: "product-list",
                    name: "ProductList",
                    component: ProductList,
                },
                {
                    path: "product-details/:id",
                    name: "ProductDetails",
                    component: ProductDetails,
                },
                {
                    path: "product-form",
                    name: "ProductForm",
                    component: ProductForm,
                },
            ],
        }
    ],
})

export default router;