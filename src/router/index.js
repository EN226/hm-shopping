import Vue from 'vue'
import VueRouter from 'vue-router'
import LayoutIndex from '@/views/layout'
import LoginIndex from '@/views/login'
import MyorderIndex from '@/views/myorder'
import PayIndex from '@/views/pay'
import ProdetailIndex from '@/views/prodetail'
import SearchIndex from '@/views/search'
import SearchList from '@/views/search/list.vue'

import HomeIndex from '@/views/layout/home.vue'
import CartIndex from '@/views/layout/cart.vue'
import CategoryIndex from '@/views/layout/category.vue'
import UserIndex from '@/views/layout/user.vue'
import store from '@/store'

Vue.use(VueRouter)

const router = new VueRouter({
  routes: [
    { path: '/', redirect: '/layout' },
    {
      path: '/layout',
      redirect: '/home',
      component: LayoutIndex,
      children: [
        { path: '/home', component: HomeIndex },
        { path: '/cart', component: CartIndex },
        { path: '/category', component: CategoryIndex },
        { path: '/user', component: UserIndex }

      ]
    },
    { path: '/login', component: LoginIndex },
    { path: '/myorder', component: MyorderIndex },
    { path: '/pay', component: PayIndex },
    { path: '/prodetail/:id', component: ProdetailIndex },
    { path: '/search', component: SearchIndex },
    { path: '/searchlist', component: SearchList }

  ]
})
const authUrl = ['/pay', '/myorder']
router.beforeEach((to, from, next) => {
  if (!authUrl.includes(to.path)) {
    next()
    return
  }
  const token = store.getters.token
  if (token) {
    next()
  } else {
    next('/login')
  }
})
export default router
