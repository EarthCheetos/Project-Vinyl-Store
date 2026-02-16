<template>
  <div class="payment-container">
    <div class="payment-card">
      <h2 class="title">Payment Confirmation</h2>
      <p class="subtitle">Scan the QR or pretend to pay to continue.</p>

      <div class="qr-box">
        <img
          src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=DUMMY_PAYMENT"
          alt="QR Code"
        />
      </div>

      <button class="pay-btn" @click="success">
        ✔ I Have Paid
      </button>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    success() {
      localStorage.removeItem("cart");
      this.$router.push("/payment-success");
    },
  },
};
</script>

<style>
/* Page container */
.payment-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
  min-height: 80vh;
  background: #f5f6fa;
  font-family: "Inter", "Poppins", sans-serif;
}

/* Card */
.payment-card {
  background: white;
  padding: 30px 40px;
  border-radius: 16px;
  box-shadow: 0px 6px 20px rgba(0,0,0,0.12);
  text-align: center;
  max-width: 360px;
}

/* Title */
.title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 8px;
}

/* Subtitle */
.subtitle {
  font-size: 16px;
  color: #666;
  margin-bottom: 20px;
}

/* QR container */
.qr-box img {
  width: 200px;
  height: 200px;
  border-radius: 12px;
  box-shadow: 0px 4px 10px rgba(0,0,0,0.15);
  margin-bottom: 25px;
}

/* Pay button */
.pay-btn {
  width: 100%;
  padding: 12px;
  border: none;
  background: linear-gradient(135deg, #2b7ae5, #1957b8);
  color: white;
  font-size: 17px;
  font-weight: 600;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.25s ease;
  box-shadow: 0px 4px 12px rgba(43,122,229,0.35);
}

.pay-btn:hover {
  background: linear-gradient(135deg, #2469c6, #164fa5);
  transform: translateY(-3px);
}
</style>
