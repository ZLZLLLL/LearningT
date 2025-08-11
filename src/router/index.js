import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Home from '../views/Home.vue'
import PurchasedCourses from '../views/PurchasedCourses.vue'
import ShopCourses from '../views/ShopCourses.vue'
import Cart from '../views/Cart.vue'
import My from '../views/My.vue'
import Orders from '../views/Orders.vue'

const routes = [
  {
    path: '/',
    redirect: '/home/welcome'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  },
  {
    path: '/home',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true },
    redirect: '/home/welcome',
    children: [
      {
        path: 'welcome',
        name: 'HomeWelcome',
        component: { render: () => null } // 由Home.vue内部渲染欢迎页
      },
      {
        path: 'purchased',
        name: 'PurchasedCourses',
        component: PurchasedCourses,
        props: true
      },
      {
        path: 'shop',
        name: 'ShopCourses',
        component: ShopCourses
      },
      {
        path: 'cart',
        name: 'Cart',
        component: Cart
      },
      {
        path: 'my',
        name: 'My',
        component: My
      },
      {
        path: 'orders',
        name: 'Orders',
        component: Orders
      },
      {
        path: 'course/:courseId',
        name: 'CourseDetail',
        component: () => import('../views/CourseDetail.vue')
      }
    ]
  },
  {
    path: '/admin',
    name: 'AdminHome',
    component: () => import('../views/admin/AdminHome.vue'),
    // children: [
    //   {
    //     path: 'course-manage',
    //     name: 'AdminCourses',
    //     component: () => import('../views/AdminCourses.vue')
    //   }
    // ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

export default router 