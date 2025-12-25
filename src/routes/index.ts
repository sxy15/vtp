import { createRouter, createWebHashHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/home/index.vue"),
  },
  {
    path: "/flip",
    name: "flip",
    component: () => import("@/views/flip/index.vue"),
  },
];

export default createRouter({
  history: createWebHashHistory(),
  routes,
});
