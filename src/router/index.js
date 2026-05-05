import { createRouter, createWebHistory } from "vue-router"

import Dashboard from "../views/Dashboard.vue"
import Register from "../views/Register.vue"
import Appointments from "../views/Appointments.vue"
import Settings from "../views/Settings.vue"

const routes = [
  { path: "/", component: Dashboard },
  { path: "/register", component: Register },
  { path: "/appointments", component: Appointments },
  { path: "/settings", component: Settings }
]

export default createRouter({
  history: createWebHistory(),
  routes
})