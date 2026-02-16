<template>
  <div class="admin-container">
    <AdminSidebar />

    <div class="admin-content">
      <h2 class="title">Admin Dashboard</h2>
      <p class="subtitle">Logged in as: <strong>{{ username }}</strong></p>
    </div>
  </div>
</template>

<script>
import AdminSidebar from "../components/AdminSidebar.vue";

export default {
  components: { AdminSidebar },

  data() {
    return {
      username: "Admin",
      role: null,
    };
  },

  mounted() {
    this.loadUser();
    this.checkAdminOnly();
  },

  methods: {
    loadUser() {
      const storedName = localStorage.getItem("username");
      const storedRole = localStorage.getItem("role");

      if (storedName) this.username = storedName;
      if (storedRole) this.role = storedRole;

      const token = localStorage.getItem("token");
      if (token) {
        try {
          const payload = JSON.parse(atob(token.split(".")[1]));
          if (payload.username) this.username = payload.username;
          if (payload.role) this.role = payload.role;
        } catch (e) {
          console.warn("Invalid token");
        }
      }
    },

    checkAdminOnly() {
      if (this.role !== "admin") {
        alert("Access denied. Admins only.");
        this.$router.push("/");
      }
    }
  }
};
</script>

<style scoped>
.admin-container {
  display: flex;
  background: #f5f6fa;
  min-height: 100vh;
  font-family: "Inter", "Poppins", "Segoe UI", sans-serif;
}

.admin-content {
  flex: 1;
  margin-left: 20px;
  padding: 30px;
  background: #fff;
  border-radius: 12px;
  margin: 20px;
  box-shadow: 0 3px 10px rgba(0,0,0,0.08);
}

.title {
  font-size: 28px;
  font-weight: 700;
  color: #2d3436;
}

.subtitle {
  margin-top: 6px;
  font-size: 16px;
  color: #636e72;
}
</style>
