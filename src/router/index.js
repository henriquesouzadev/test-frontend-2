import { createRouter, createWebHistory } from "vue-router";
import Detail from "../views/Detail.vue";
import Home from "../views/Home.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/video/:id", component: Detail },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
