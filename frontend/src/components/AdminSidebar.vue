<template>
  <div class="sidebar">
    <h3>Admin Menu</h3>

    <router-link to="/admin">Dashboard</router-link>
    <router-link to="/admin/users">Users</router-link>
    <router-link to="/admin/vinyls">Vinyls</router-link>
    <button class="logout-btn" @click="logout">Logout</button>
  </div>
</template>

<script>
export default {
  methods: {
    logout() {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      this.$router.push("/login");
    }
  }
};
</script>

<style>
.sidebar {
  width: 200px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sidebar a {
  padding: 10px 12px;
  border-radius: 6px;
  text-decoration: none;
  color: #333;
  background: #f2f2f2;
  transition: 0.25s ease;
  font-size: 15px;
}

/* Hover effect */
.sidebar a:hover {
  background: #e0e0e0;
  padding-left: 16px; /* slight slide effect */
}

/* Active link */
.router-link-active {
  background: #d9d9d9;
  font-weight: bold;
}

/* Logout button stays unchanged */
.logout-btn {
  background: #e63946;
  border: none;
  padding: 8px 14px;
  color: white;
  font-size: 15px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}
</style>
