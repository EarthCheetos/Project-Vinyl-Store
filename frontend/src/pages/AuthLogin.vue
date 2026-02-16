<template>
  <div class="login-container">
    <div class="login-box">
      <h2 class="title">Login</h2>

      <input
        class="input"
        v-model="username"
        placeholder="Username"
      />

      <input
        class="input"
        type="password"
        v-model="password"
        placeholder="Password"
      />

      <button class="btn login-btn" @click="login">Login</button>

      <p class="register-text">
        Don't have an account?
        <router-link to="/register" class="link">Register</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      username: "",
      password: "",
    };
  },

  methods: {
    async login() {
      try {
        const res = await axios.post("/auth/login", {
          username: this.username,
          password: this.password,
        });

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);

        if (res.data.role === "admin") this.$router.push("/admin");
        else this.$router.push("/user");

      } catch (err) {
        alert(err.response?.data?.message || "Invalid login");
      }
    },
  },
};
</script>

<style scoped>
/* FULL CENTERED LAYOUT */
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f5f6fa;
  font-family: "Segoe UI", sans-serif;
}

/* LOGIN CARD */
.login-box {
  background: #ffffff;
  padding: 40px 35px;
  border-radius: 14px;
  box-shadow: 0 3px 12px rgba(0,0,0,0.12);
  width: 320px;
  text-align: center;
}

.title {
  margin-bottom: 20px;
  font-size: 26px;
  font-weight: 600;
  color: #2d3436;
}

/* INPUTS */
.input {
  width: 100%;
  padding: 10px;
  margin-bottom: 14px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 14px;
}

/* BUTTON */
.btn.login-btn {
  width: 100%;
  padding: 10px;
  background: #0984e3;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;
  margin-top: 4px;
}

.btn.login-btn:hover {
  background: #0773c7;
}

/* REGISTER TEXT */
.register-text {
  margin-top: 14px;
  font-size: 14px;
  color: #636e72;
}

.link {
  color: #0984e3;
  text-decoration: none;
  font-weight: 500;
}
</style>
