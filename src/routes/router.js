import { createWebHistory, createRouter } from 'vue-router'

import DefaultLayout from '../pages/client/DefaultLayout.vue'
import Home from '../pages/client/Home.vue'
import About from '../pages/client/About.vue'
import Product from '../pages/client/Product.vue'
import Contact from '../pages/client/Contact.vue'
import Login from '../pages/Login.vue'
import AdminLayout from '../pages/admin/AdminLayout.vue'
import Dashboard from '../pages/admin/Dashboard.vue'
import List from '../pages/admin/Category/List.vue'
import Add from '../pages/admin/Category/Add.vue'
import Edit from '../pages/admin/Category/Edit.vue'
import productlist from '../pages/admin/Product/productlist.vue'
import productadd from '../pages/admin/Product/productadd.vue'
import productedit from '../pages/admin/Product/productedit.vue'
const routes = [
  {
    path: '/',
    component: DefaultLayout,
    children: [
      { path: '/', component: Home },
      { path: '/about', component: About },
      { path: '/product', component: Product },
      { path: '/contact', component: Contact }
    ]
  },
  {
    path: '/login',
    component: Login
  },
  {
    path: '/admin',
    component: AdminLayout,
    children: [
      {
        path: '',
        component: Dashboard
      },
      {

        path: '/categorylist',
        component: List
      },
      {

        path: '/categoryadd',
        component: Add
      },
      {

        path: '/categoryEdit/:id',
        component: Edit
      },
      {
        path: 'productList',
        component: productlist
      },
      {
        path: 'productadd',
        component: Add
      },
      {
        path: 'productedit/:id',
        component: productedit
      }

    ]
  }

]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})