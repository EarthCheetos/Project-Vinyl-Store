<template>
  <div>
    <h2>Edit User</h2>

    <input v-model="email" placeholder="Email">
    <select v-model="role">
      <option value="user">User</option>
      <option value="admin">Admin</option>
    </select>

    <button @click="update">Save</button>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return { email: "", role: "user" };
  },
  async created() {
    const id = this.$route.params.id;
    const res = await axios.get("http://localhost:3000/admin/users/" + id, {
      headers: { Authorization: localStorage.getItem("token") }
    });

    this.email = res.data.email;
    this.role = res.data.role;
  },
  methods: {
    async update() {
      const id = this.$route.params.id;

      await axios.put("http://localhost:3000/admin/users/" + id,
        {
          email: this.email,
          role: this.role
        },
        {
          headers: { Authorization: localStorage.getItem("token") }
        }
      );

      alert("Updated!");
      this.$router.push("/admin/users");
    }
  }
};
</script>
