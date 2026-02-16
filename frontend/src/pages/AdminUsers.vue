<template>
  <div class="admin-container">
    <AdminSidebar />

    <div class="content">
      <h2 class="title">Manage Users</h2>

      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>{{ user.id }}</td>
            <td>{{ user.username }}</td>
            <td>{{ user.role }}</td>

            <td>
              <div class="actions">
                <button 
                  class="btn edit" 
                  v-if="user.role !== 'admin'" 
                  @click="startEdit(user)"
                >
                  Edit
                </button>

                <button 
                  class="btn delete" 
                  v-if="user.role !== 'admin'" 
                  @click="deleteUser(user.id)"
                >
                  Delete
                </button>

                <span v-if="user.role === 'admin'" class="tag">Protected</span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Edit Modal -->
      <div v-if="editingUser" class="modal">
        <div class="modal-box">
          <h3>Edit User</h3>

          <label>Username</label>
          <input v-model="editingUser.username" class="input" />

          <div class="modal-buttons">
            <button class="btn save" @click="saveEdit">Save</button>
            <button class="btn cancel" @click="cancelEdit">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import AdminSidebar from "../components/AdminSidebar.vue";

export default {
  components: { AdminSidebar },

  data() {
    return {
      users: [],
      editingUser: null,
    };
  },

  mounted() {
    this.loadUsers();
  },

  methods: {
    async loadUsers() {
      const res = await axios.get("/admin/users");
      this.users = res.data;
    },

    startEdit(user) {
      this.editingUser = { ...user };
    },

    cancelEdit() {
      this.editingUser = null;
    },

    async saveEdit() {
      await axios.put(`/admin/users/${this.editingUser.id}`, {
        username: this.editingUser.username,
      });

      this.editingUser = null;
      this.loadUsers();
    },

    async deleteUser(id) {
      if (!confirm("Delete this user?")) return;
      await axios.delete(`/admin/users/${id}`);
      this.loadUsers();
    },
  },
};
</script>

<style scoped>
/* Layout */
.admin-container {
  display: flex;
  min-height: 100vh;
  background: #f5f6fa;
  font-family: "Segoe UI", sans-serif;
}

.content {
  flex: 1;
  padding: 30px;
}

/* Headings */
.title {
  font-size: 26px;
  font-weight: 600;
  margin-bottom: 20px;
}

/* Table Styles */
.table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.table th {
  background: #2d3436;
  color: white;
  padding: 12px;
  text-align: left;
  font-size: 14px;
}

.table td {
  padding: 10px 12px;
  border-bottom: 1px solid #eee;
}

.actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

/* Buttons */
.btn {
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
}

.edit {
  background: #0984e3;
  color: white;
}

.delete {
  background: #d63031;
  color: white;
}

.tag {
  background: #b2bec3;
  padding: 5px 10px;
  border-radius: 6px;
  color: #2d3436;
  font-size: 12px;
}

/* Modal */
.modal {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.45);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-box {
  width: 300px;
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 3px 15px rgba(0,0,0,0.3);
}

.input {
  width: 100%;
  padding: 8px;
  margin-top: 5px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
}

.modal-buttons {
  margin-top: 14px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.save {
  background: #00b894;
  color: white;
}

.cancel {
  background: #b2bec3;
}
</style>
