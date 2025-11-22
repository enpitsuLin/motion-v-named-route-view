import { createApp } from 'vue' 
import App from './App.vue'

import { createMemoryHistory, createRouter } from 'vue-router'

import HomeView from './views/Home.vue'
import AboutView from './views/About.vue'
import HomeViewBanner from './views/About@banner.vue'

const routes = [
  {
    path: '/',
    component: HomeView
  },
  {
    path: '/about',
    components: {
      default: AboutView,
      banner: HomeViewBanner
    }
  },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

createApp(App)
  .use(router)
  .mount('#app')
