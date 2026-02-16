<template>
  <div class="admin-container">
    <AdminSidebar />

    <div class="content">
      <h2 class="title">Manage Vinyls</h2>

      <!-- ADD VINYL FORM -->
      <div class="add-box">
        <h3>Add New Vinyl</h3>

        <div class="form-row">
          <input class="input" v-model="newVinyl.title" placeholder="Vinyl Title" />
          <input class="input" v-model="newVinyl.artist" placeholder="Artist" />
          <input class="input" v-model="newVinyl.price" type="number" placeholder="Price" />
        </div>

        <div class="form-row">
          <input type="file" @change="onNewImageSelect" />

          <img 
            v-if="newVinylPreview" 
            :src="newVinylPreview" 
            class="preview"
          />
        </div>

        <button class="btn add" @click="createVinyl">Add Vinyl</button>
      </div>

      <!-- VINYL TABLE -->
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Artist</th>
            <th>Price</th>
            <th>Image</th>
            <th style="width: 220px;">Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="vinyl in vinyls" :key="vinyl.id">
            <td>{{ vinyl.id }}</td>

            <!-- TITLE -->
            <td>
              <input 
                v-if="editingId === vinyl.id" 
                v-model="editVinyl.title"
                class="input small"
              />
              <span v-else>{{ vinyl.title }}</span>
            </td>

            <!-- ARTIST -->
            <td>
              <input 
                v-if="editingId === vinyl.id" 
                v-model="editVinyl.artist"
                class="input small"
              />
              <span v-else>{{ vinyl.artist }}</span>
            </td>

            <!-- PRICE -->
            <td>
              <input 
                v-if="editingId === vinyl.id" 
                v-model="editVinyl.price" 
                type="number"
                class="input small"
              />
              <span v-else>฿{{ vinyl.price }}</span>
            </td>

            <!-- IMAGE -->
            <td>
              <div v-if="editingId === vinyl.id">
                <input type="file" @change="onEditImageSelect" />
                <img 
                  v-if="editVinylPreview"
                  :src="editVinylPreview"
                  class="preview small"
                />
              </div>

              <img 
                v-else 
                :src="`http://localhost:3000${vinyl.image}`"
                class="preview small"
              />
            </td>

            <!-- BUTTONS -->
            <td class="actions">
              <button 
                class="btn edit" 
                v-if="editingId !== vinyl.id" 
                @click="startEdit(vinyl)"
              >
                Edit
              </button>

              <button 
                class="btn delete"
                v-if="editingId !== vinyl.id" 
                @click="deleteVinyl(vinyl.id)"
              >
                Delete
              </button>

              <button 
                class="btn save"
                v-if="editingId === vinyl.id" 
                @click="saveEdit(vinyl.id)"
              >
                Save
              </button>

              <button 
                class="btn cancel"
                v-if="editingId === vinyl.id" 
                @click="cancelEdit"
              >
                Cancel
              </button>
            </td>
          </tr>
        </tbody>
      </table>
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
      vinyls: [],
      editingId: null,

      // NEW VINYL
      newVinyl: {
        title: "",
        artist: "",
        price: "",
        imageFile: null,
      },
      newVinylPreview: null,

      // EDIT VINYL
      editVinyl: {
        title: "",
        artist: "",
        price: "",
        imageFile: null,
      },
      editVinylPreview: null,
    };
  },

  created() {
    this.fetchVinyls();
  },

  methods: {
    async fetchVinyls() {
      const res = await axios.get("/admin/vinyls");
      this.vinyls = res.data;
    },

    onNewImageSelect(e) {
      const file = e.target.files[0];
      this.newVinyl.imageFile = file;
      this.newVinylPreview = URL.createObjectURL(file);
    },

    onEditImageSelect(e) {
      const file = e.target.files[0];
      this.editVinyl.imageFile = file;
      this.editVinylPreview = URL.createObjectURL(file);
    },

    async createVinyl() {
      if (!this.newVinyl.title || !this.newVinyl.artist || !this.newVinyl.price) {
        return alert("Please fill all vinyl fields");
      }

      const formData = new FormData();
      formData.append("title", this.newVinyl.title);
      formData.append("artist", this.newVinyl.artist);
      formData.append("price", this.newVinyl.price);

      if (this.newVinyl.imageFile) {
        formData.append("image", this.newVinyl.imageFile);
      }

      await axios.post("/admin/vinyls", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      this.newVinyl = { title: "", artist: "", price: "", imageFile: null };
      this.newVinylPreview = null;
      this.fetchVinyls();
    },

    startEdit(vinyl) {
      this.editingId = vinyl.id;
      this.editVinyl = {
        title: vinyl.title,
        artist: vinyl.artist,
        price: vinyl.price,
        imageFile: null,
      };
      this.editVinylPreview = null;
    },

    cancelEdit() {
      this.editingId = null;
      this.editVinylPreview = null;
    },

    async saveEdit(id) {
      const formData = new FormData();
      formData.append("title", this.editVinyl.title);
      formData.append("artist", this.editVinyl.artist);
      formData.append("price", this.editVinyl.price);

      if (this.editVinyl.imageFile) {
        formData.append("image", this.editVinyl.imageFile);
      }

      await axios.put(`/admin/vinyls/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      this.editingId = null;
      this.editVinylPreview = null;
      this.fetchVinyls();
    },

    async deleteVinyl(id) {
      if (!confirm("Delete this vinyl?")) return;

      await axios.delete(`/admin/vinyls/${id}`);
      this.fetchVinyls();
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

.title {
  font-size: 26px;
  font-weight: 600;
  margin-bottom: 20px;
}

/* Add Vinyl Box */
.add-box {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 25px;
}

.add-box h3 {
  margin-bottom: 12px;
}

.form-row {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}

.input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
  flex: 1;
}

.input.small {
  width: 120px;
}

.preview {
  width: 70px;
  border-radius: 6px;
  margin-left: 10px;
}

.preview.small {
  width: 55px;
}

/* Table */
.table {
  width: 100%;
  background: white;
  border-collapse: collapse;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.table th {
  background: #2d3436;
  color: white;
  padding: 12px;
  text-align: left;
}

.table td {
  padding: 10px 12px;
  border-bottom: 1px solid #eee;
}

.actions {
  display: flex;
  gap: 8px;
}

/* Buttons */
.btn {
  padding: 6px 12px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 13px;
}

.btn.add {
  background: #00b894;
  color: white;
}

.btn.edit {
  background: #0984e3;
  color: white;
}

.btn.delete {
  background: #d63031;
  color: white;
}

.btn.save {
  background: #00b894;
  color: white;
}

.btn.cancel {
  background: #b2bec3;
}
</style>
