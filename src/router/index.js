import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Init from '../views/Init.vue'
import CICD from '../views/CICD.vue'
import Deploy from '../views/Deploy.vue'
import Tests from '../views/Tests.vue'
import ShitFlow from '../views/ShitFlow.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/init', name: 'Init', component: Init },
  { path: '/cicd', name: 'CICD', component: CICD },
  { path: '/deploy', name: 'Deploy', component: Deploy },
  { path: '/tests', name: 'Tests', component: Tests },
  { path: '/shitflow', name: 'ShitFlow', component: ShitFlow }
]

const router = createRouter({
  history: createWebHistory('/docusaurus-ci-exam/'),
  routes
})

export default router

// Made by ElieTheeGeek