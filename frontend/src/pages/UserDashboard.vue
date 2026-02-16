<template>
  <div class="dashboard">
    <UserNavbar />

    <div class="content">
      <h2>User Dashboard</h2>
      <p class="welcome">Welcome user!</p>

      <router-link to="/vinyls" class="browse-btn">
        Browse Vinyls
      </router-link>
    </div>
  </div>
</template>

<script>
import UserNavbar from "../components/UserNavbar.vue";

export default {
  components: { UserNavbar }
};
</script>

<style>
/* Global modern font */
* {
  font-family: "Inter", "Poppins", "Segoe UI", sans-serif;
}

.dashboard {
  padding: 30px;
  max-width: 900px;
  margin: auto;
}

.content {
  margin-top: 40px;
  padding: 30px;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0px 4px 12px rgba(0,0,0,0.08);
  border: 1px solid #eee;
  transition: 0.25s;
}

.content:hover {
  transform: translateY(-4px);
  box-shadow: 0px 8px 18px rgba(0,0,0,0.12);
}

h2 {
  font-size: 28px;
  font-weight: 700;
  color: #222;
  margin-bottom: 10px;
}

.welcome {
  font-size: 18px;
  color: #666;
  margin-bottom: 25px;
}

/* Modern Gradient Button */
.browse-btn {
  display: inline-block;
  background: linear-gradient(135deg, #2b7ae5, #1957b8);
  color: white;
  padding: 12px 22px;
  border-radius: 10px;
  text-decoration: none;
  font-size: 17px;
  font-weight: 600;
  box-shadow: 0px 4px 10px rgba(43,122,229,0.4);
  transition: 0.25s;
}

.browse-btn:hover {
  background: linear-gradient(135deg, #2469c6, #164fa5);
  transform: translateY(-3px);
}

</style>
