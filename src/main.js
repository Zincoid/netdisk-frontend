import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import axios from 'axios'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as Icons from '@element-plus/icons-vue';

const app = createApp(App)

axios.defaults.baseURL = process.env.VUE_APP_API_BASE_URL || 'http://localhost:8080/'

Object.keys(Icons).forEach(key => {
   app.component(key, Icons[key]);
});

app.use(router)
   .use(ElementPlus)
   .mount('#app')

app.config.globalProperties.$axios = axios
