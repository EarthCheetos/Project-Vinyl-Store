<template>
  <div class="register-container">
    <div class="register-box">
      <h2 class="title">Create Account</h2>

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

      <button class="btn register-btn" @click="register">Register</button>

      <p class="login-text">
        Already have an account?
        <router-link to="/login" class="link">Login</router-link>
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
      password: ""
    };
  },

  methods: {
    async register() {
      try {
        const res = await axios.post("/auth/register", {
          username: this.username,
          password: this.password
        });

        alert(res.data.message || "Registered!");
        this.$router.push("/login");

      } catch (err) {
        alert(err.response?.data?.message || "Registration failed");
      }
    }
  }
};
</script>

<style scoped>
/* FULL CENTERED LAYOUT */
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f5f6fa;
  font-family: "Segoe UI", sans-serif;
}

/* REGISTER CARD */
.register-box {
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
.btn.register-btn {
  width: 100%;
  padding: 10px;
  background: #00b894;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;
  margin-top: 4px;
}

.btn.register-btn:hover {
  background: #009f80;
}

/* LOGIN TEXT */
.login-text {
  margin-top: 14px;
  font-size: 14px;
  color: #636e72;
}

.link {
  color: #00b894;
  text-decoration: none;
  font-weight: 500;
}
</style>
