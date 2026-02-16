<template>
  <div class="cart-container">
    <h2 class="title">🛒 Your Cart</h2>

    <!-- Empty -->
    <div v-if="cart.length === 0" class="empty-box">
      <p>Your cart is empty.</p>

      <button class="continue-btn" @click="goShop">
        ← Continue Shopping
      </button>
    </div>

    <!-- Cart table -->
    <div v-else>
      <table class="cart-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Artist</th>
            <th>Qty</th>
            <th>Price (฿)</th>
            <th>Total (฿)</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="item in cart" :key="item.id">
            <td>{{ item.title }}</td>
            <td>{{ item.artist }}</td>
            <td>{{ item.quantity }}</td>
            <td>{{ item.price }}</td>
            <td>{{ item.price * item.quantity }}</td>
            <td>
              <button class="remove-btn" @click="removeItem(item.id)">Remove</button>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Bottom Section -->
      <div class="bottom-row">
        <button class="continue-btn" @click="goShop">← Continue Shopping</button>

        <div class="total-box">
          <h3>Grand Total: <span>{{ grandTotal }} ฿</span></h3>

          <button class="pay-btn" @click="goToPayment">
            Proceed to Payment →
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      cart: [],
    };
  },

  computed: {
    grandTotal() {
      return this.cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },
  },

  methods: {
    loadCart() {
      const saved = localStorage.getItem("cart");
      this.cart = saved ? JSON.parse(saved) : [];
    },

    removeItem(id) {
      this.cart = this.cart.filter((i) => i.id !== id);
      localStorage.setItem("cart", JSON.stringify(this.cart));
    },

    goToPayment() {
      this.$router.push("/payment");
    },

    goShop() {
      this.$router.push("/vinyls");
    },
  },

  mounted() {
    this.loadCart();
  },
};
</script>

<style scoped>
.cart-container {
  padding: 25px;
  max-width: 900px;
  margin: auto;
}

.title {
  margin-bottom: 15px;
}

/* Empty */
.empty-box {
  padding: 20px;
  text-align: center;
  background: #f9f9f9;
  border-radius: 10px;
}

/* Table styling */
.cart-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

.cart-table th,
.cart-table td {
  border: 1px solid #ddd;
  padding: 10px;
}

.cart-table th {
  background: #fafafa;
  font-weight: bold;
}

/* Buttons */
.remove-btn {
  background: #ff4b4b;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

.remove-btn:hover {
  background: #d63c3c;
}

.continue-btn {
  background: #555;
  color: white;
  border: none;
  padding: 10px 14px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

.continue-btn:hover {
  background: #444;
}

.pay-btn {
  background: #2b7a0b;
  color: white;
  border: none;
  padding: 12px 18px;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: 0.2s;
}

.pay-btn:hover {
  background: #256708;
}

/* Bottom row layout */
.bottom-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.total-box {
  text-align: right;
}

.total-box span {
  font-weight: bold;
  color: #2b7a0b;
}
</style>
