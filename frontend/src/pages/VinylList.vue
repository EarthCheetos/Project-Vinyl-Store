<template>
  <div class="vinyl-container">
    <UserNavbar />
    <h2 class="title">Vinyl Records</h2>
    <button class="cart-btn" @click="$router.push('/cart')">
      🛒 View Cart
    </button>
    <!-- Loading -->
    <p v-if="loading" class="loading">Loading...</p>

    <!-- Error -->
    <p v-if="error" class="error">{{ error }}</p>

    <!-- Vinyl List -->
    <div v-if="!loading && !error" class="grid">
      <div v-for="v in vinyls" :key="v.id" class="card">
        <img :src="v.image ? backendURL + v.image : defaultImage" alt="vinyl cover" class="cover" />

        <div class="info">
          <h3 class="title-text">{{ v.title }}</h3>
          <p class="artist">{{ v.artist }}</p>
          <p class="price">฿{{ formatPrice(v.price) }}</p>
        </div>

        <!-- Quantity selector -->
        <div class="qty-box">
          <button @click="decreaseQty(v.id)">−</button>
          <input type="number" v-model.number="quantities[v.id]" min="1" />
          <button @click="increaseQty(v.id)">+</button>
        </div>

        <button class="order-btn" @click="orderVinyl(v.id)">
          Add to Cart
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import api from "../services/api";
import UserNavbar from "../components/UserNavbar.vue";

export default {
  components: { UserNavbar },

  data() {
    return {
      vinyls: [],
      quantities: {},
      loading: true,
      error: null,
      backendURL: "http://localhost:3000",
      defaultImage: "https://via.placeholder.com/200?text=No+Image"
    };
  },

  async mounted() {
    await this.getVinyls();
  },

  methods: {
    async getVinyls() {
      try {
        const res = await api.get(`/vinyl`);
        this.vinyls = res.data;

        // set default qty = 1
        this.vinyls.forEach(v => {
          this.quantities[v.id] = 1;
        });

      } catch (err) {
        this.error = "Failed to load vinyl records.";
        console.error("Fetch vinyls error:", err);
      } finally {
        this.loading = false;
      }
    },

    // Quantity controls
    increaseQty(id) {
      this.quantities[id]++;
    },
    decreaseQty(id) {
      if (this.quantities[id] > 1) {
        this.quantities[id]--;
      }
    },

    // ----------------------------------
    // FRONTEND-ONLY CART (localStorage)
    // ----------------------------------
    orderVinyl(vinylId) {
      const product = this.vinyls.find(v => v.id === vinylId);
      const qty = this.quantities[vinylId];

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const existing = cart.find(i => i.id === vinylId);

      if (existing) {
        existing.quantity += qty;
      } else {
        cart.push({
          id: product.id,
          title: product.title,
          artist: product.artist,
          price: product.price,
          image: product.image,
          quantity: qty
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));

      alert(`Added ${qty} × ${product.title} to cart!`);
    },

    formatPrice(value) {
      return Number(value).toLocaleString("en-US");
    }
  }
};
</script>


<style>
* {
  font-family: "Inter", "Poppins", "Segoe UI", sans-serif;
}

.vinyl-container {
  padding: 20px;
  max-width: 1200px;
  margin: auto;
}

.title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #222;
  letter-spacing: 0.5px;
  text-align: center;
}

/* Cart Button */
.cart-btn {
  background: #1a73e8;
  color: white;
  padding: 10px 18px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  display: block;
  margin: 0 auto 20px auto;
  transition: 0.25s;
  box-shadow: 0px 3px 8px rgba(26, 115, 232, 0.3);
}

.cart-btn:hover {
  background: #165fc8;
  transform: translateY(-3px);
}

/* Loading & Error */
.loading {
  color: #555;
  font-size: 18px;
  text-align: center;
}

.error {
  color: #d9534f;
  text-align: center;
  font-size: 18px;
}

/* Grid */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 22px;
}

/* Vinyl Cards */
.card {
  background: #ffffff;
  border-radius: 16px;
  padding: 15px;
  text-align: center;
  transition: 0.25s;
  border: 1px solid #e5e5e5;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.06);
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0px 6px 16px rgba(0, 0, 0, 0.12);
}

.cover {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 12px;
}

.info {
  margin-top: 12px;
}

.title-text {
  font-size: 17px;
  font-weight: 700;
  color: #222;
}

.artist {
  color: #666;
  font-size: 15px;
  margin-top: 2px;
}

.price {
  font-size: 20px;
  font-weight: 700;
  color: #28a745;
  margin-top: 8px;
}

/* Quantity Box */
.qty-box {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin: 12px 0;
}

.qty-box input {
  width: 55px;
  padding: 6px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 15px;
  font-weight: 600;
}

.qty-box button {
  width: 32px;
  height: 32px;
  background: #f0f0f0;
  border-radius: 8px;
  border: none;
  font-size: 20px;
  cursor: pointer;
  transition: 0.2s;
  font-weight: bold;
}

.qty-box button:hover {
  background: #dcdcdc;
}

/* Add to Cart Button */
.order-btn {
  width: 100%;
  padding: 12px;
  background: #28a745;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 700;
  color: white;
  cursor: pointer;
  margin-top: 10px;
  transition: 0.25s;
  box-shadow: 0px 3px 10px rgba(40, 167, 69, 0.3);
}

.order-btn:hover {
  background: #218838;
  transform: translateY(-3px);
}
</style>
