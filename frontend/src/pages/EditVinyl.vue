<template>
  <div>
    <h2>Edit Vinyl</h2>

    <input v-model="title" placeholder="Title">
    <input v-model="artist" placeholder="Artist">
    <input v-model="price" placeholder="Price">

    <button @click="updateVinyl">Save</button>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return { title: "", artist: "", price: "" };
  },
  async created() {
    const id = this.$route.params.id;
    const res = await axios.get("http://localhost:3000/vinyl/" + id);
    const v = res.data[0];

    this.title = v.title;
    this.artist = v.artist;
    this.price = v.price;
  },
  methods: {
    async updateVinyl() {
      const id = this.$route.params.id;

      await axios.put("http://localhost:3000/vinyl/" + id, {
        title: this.title,
        artist: this.artist,
        price: this.price
      });

      alert("Updated!");
      this.$router.push("/admin/vinyls");
    }
  }
};
</script>
