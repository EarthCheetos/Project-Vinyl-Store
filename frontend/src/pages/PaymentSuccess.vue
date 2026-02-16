<template>
  <div class="success-container">
    <div class="success-card">
      <div class="icon-check">✔</div>

      <h1 class="title">Payment Successful 🎉</h1>
      <p class="subtitle">Thank you for your order! Your payment has been confirmed.</p>

      <router-link to="/vinyls" class="shop-btn">
        Continue Shopping
      </router-link>
    </div>
  </div>
</template>

<style>
/* Page Centering */
.success-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
  min-height: 80vh;
  background: #f7f9fc;
  font-family: "Inter", "Poppins", sans-serif;
}

/* Card */
.success-card {
  background: white;
  padding: 35px 45px;
  width: 380px;
  border-radius: 18px;
  text-align: center;
  box-shadow: 0px 6px 20px rgba(0,0,0,0.12);
  animation: fadeIn 0.5s ease;
}

/* Check Icon */
.icon-check {
  font-size: 48px;
  background: #2ecc71;
  color: white;
  width: 80px;
  height: 80px;
  margin: auto;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0px 4px 12px rgba(46, 204, 113, 0.4);
  animation: pop 0.45s ease;
}

/* Title */
.title {
  margin-top: 18px;
  font-size: 28px;
  font-weight: 700;
}

/* Subtitle */
.subtitle {
  color: #555;
  font-size: 16px;
  margin: 12px 0 25px;
}

/* Button */
.shop-btn {
  display: inline-block;
  background: linear-gradient(135deg, #2b7ae5, #1957b8);
  padding: 12px 22px;
  color: white;
  font-size: 17px;
  font-weight: 600;
  border-radius: 10px;
  text-decoration: none;
  box-shadow: 0px 4px 12px rgba(43,122,229,0.35);
  transition: 0.25s ease;
}

.shop-btn:hover {
  transform: translateY(-3px);
  background: linear-gradient(135deg, #2469c6, #164fa5);
}

/* Animations */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pop {
  0% { transform: scale(0.4); opacity: 0; }
  80% { transform: scale(1.1); }
  100% { transform: scale(1); opacity: 1; }
}
</style>
