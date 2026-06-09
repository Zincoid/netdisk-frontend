import { createRouter, createWebHashHistory } from 'vue-router'
import LoginView from '@/views/Login.vue'
import RegisterView from '@/views/Register.vue'
import IndexView from '@/views/Index.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: LoginView
  },

  {
    path: '/register',
    name: 'Register',
    component: RegisterView
  },

  {
    path: '/index',
    name: 'Index',
    component: IndexView
  },

  {
    path: '/',
    name: 'login',
    component: LoginView
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

// router.beforeEach((to, from, next)=>{
//   if (!(to.name==='login' || to.name==='Login' || to.name==='Register') && localStorage.getItem("token")===null){
//     console.log("请登录！")
//     Message({
//       message: "请登录",
//       type: "warning"
//     })
//     next('/login')
//   }else {
//     next()
//   }
// })

export default router
