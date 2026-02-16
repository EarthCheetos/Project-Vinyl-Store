import { createRouter, createWebHistory } from "vue-router";

// Auth pages
import AuthLogin from "../pages/AuthLogin.vue";
import AuthRegister from "../pages/AuthRegister.vue";

// User pages
import UserDashboard from "../pages/UserDashboard.vue";
import VinylList from "../pages/VinylList.vue";
import CartPage from "@/pages/CartPage.vue";
import AdminDashboard from "../pages/AdminDashboard.vue";
import AdminUsers from "../pages/AdminUsers.vue";
import AdminVinyls from "../pages/AdminVinyls.vue";
import PaymentPage from "@/pages/PaymentPage.vue";
import PaymentSuccess from "@/pages/PaymentSuccess.vue";
const routes = [
  { path: "/", redirect: "/login" },

  { path: "/login", name: "login", component: AuthLogin },
  { path: "/register", name: "register", component: AuthRegister },

  // User
  {
    path: "/user",
    name: "user",
    component: UserDashboard,
    meta: { requiresAuth: true },
  },

  {
    path: "/vinyls",
    name: "vinyls",
    component: VinylList,
    meta: { requiresAuth: true },
  },

  // Cart
  {
    path: "/cart",
    name: "cart",
    component: CartPage,
    meta: { requiresAuth: true },
  },

  // Admin
  {
    path: "/admin",
    name: "admin",
    component: AdminDashboard,
    meta: { requiresAuth: true, requiresAdmin: true },
  },
  {
    path: "/admin/users",
    name: "admin-users",
    component: AdminUsers,
    meta: { requiresAuth: true, requiresAdmin: true },
  },
  {
    path: "/admin/vinyls",
    name: "admin-vinyls",
    component: AdminVinyls,
    meta: { requiresAuth: true, requiresAdmin: true },
  },
  { 
  path: "/payment",
  name: "payment",
  component: PaymentPage 
},

{
  path: "/payment-success",
  name: "payment-success",
  component: PaymentSuccess
},
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// ------------------------------------------------------
// GLOBAL GUARDS
// ------------------------------------------------------
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const isAdmin = role === "admin";

  // Require auth
  if (to.meta.requiresAuth && !token) {
    return next("/login");
  }

  // Admin-only pages
  if (to.meta.requiresAdmin && !isAdmin) {
    return next("/user");
  }

  next();
});

export default router;
