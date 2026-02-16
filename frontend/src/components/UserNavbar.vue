<template>
  <nav class="navbar">
    <div class="nav-left">
      <h2 class="logo">User Dashboard</h2>

      <router-link class="nav-link" to="/user">Home</router-link>
      <router-link class="nav-link" to="/vinyls">Vinyls</router-link>
    </div>

    <div class="nav-right">
      <button class="logout-btn" @click="logout">Logout</button>
    </div>
  </nav>
</template>

<script>
export default {
  name: "UserNavbar",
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
/* NAVBAR */
.navbar {
  width: 100%;
  padding: 14px 28px;
  background: rgba(15, 15, 15, 0.92);
  backdrop-filter: blur(6px);
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: "Inter", "Poppins", sans-serif;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 0px 3px 12px rgba(0,0,0,0.25);
}

/* LOGO */
.logo {
  margin-right: 32px;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.4px;
  color: #ffffff;
}

/* LEFT SIDE NAV */
.nav-left {
  display: flex;
  align-items: center;
  gap: 24px;
}

/* NAV LINKS */
.nav-link {
  position: relative;
  color: #e5e5e5;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  padding-bottom: 4px;
  transition: color 0.25s ease, opacity 0.25s;
}

.nav-link:hover {
  color: #4fd1c5;
}

/* Smooth underline */
.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -3px;
  width: 0%;
  height: 2px;
  border-radius: 2px;
  background: #4fd1c5;
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}

/* ACTIVE PAGE */
.router-link-active {
  color: #4fd1c5 !important;
}

.router-link-active::after {
  width: 100%;
}

/* LOGOUT BUTTON */
.logout-btn {
  background: linear-gradient(135deg, #e63946, #b51f29);
  border: none;
  padding: 9px 18px;
  color: white;
  font-size: 15px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  box-shadow: 0px 4px 12px rgba(230, 57, 70, 0.35);
  transition: 0.25s ease;
}

.logout-btn:hover {
  background: linear-gradient(135deg, #d62828, #9a1a22);
  transform: translateY(-2px);
}

</style>
