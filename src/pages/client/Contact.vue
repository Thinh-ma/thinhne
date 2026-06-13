<script setup>
import Banner from './Banner.vue'
</script>

<template>
  <div class="contact-page">
    <Banner />

    <div class="container">
      <div class="title-section">
        <h1>Get In Touch</h1>
        <p>
          We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
      </div>

      <div class="contact-grid">
        <!-- Card 1 -->
        <div class="contact-card">
          <div class="icon">📍</div>
          <h3>Visit Our Store</h3>
          <p>123 Coffee Street</p>
          <p>Can Tho City, Vietnam</p>
          <div class="info">
            <p>Mon - Fri: 7:00 AM - 9:00 PM</p>
            <p>Sat - Sun: 8:00 AM - 10:00 PM</p>
          </div>
        </div>

        <!-- Card 2 -->
        <div class="contact-card">
          <div class="icon">📞</div>
          <h3>Call Us</h3>
          <p>+84 123 456 789</p>
          <div class="info">
            <p>Available 24/7 for orders</p>
            <p>Customer service: 8AM - 6PM</p>
          </div>
        </div>

        <!-- Card 3 -->
        <div class="contact-card">
          <div class="icon">✉️</div>
          <h3>Email Us</h3>
          <p>info@phucthinhcoffee.com</p>
          <div class="info">
            <p>We'll respond within 24 hours</p>
            <p>Business inquiries welcome</p>
          </div>
        </div>
      </div>

      <!-- FORM LIÊN HỆ -->
      <div class="contact-form">
        <h2>Send a Message</h2>

        <form>
          <div class="form-group">
            <label>Họ và tên</label>
            <input type="text" placeholder="Nhập họ tên" />
          </div>

          <div class="form-group">
            <label>Email</label>
            <input type="email" placeholder="Nhập email" />
          </div>

          <div class="form-group">
            <label>Số điện thoại</label>
            <input type="text" placeholder="Nhập số điện thoại" />
          </div>

          <div class="form-group">
            <label>Nội dung</label>
            <textarea rows="5" placeholder="Bạn muốn liên hệ gì?"></textarea>
          </div>

          <button type="submit">Gửi liên hệ</button>
        </form>
      </div>

    </div>
  </div>
</template>

<style scoped>
.contact-page {
  min-height: 100vh;
  background: #f9fafb;
}

.container {
  max-width: 1400px;
  margin: auto;
  padding: 60px 20px;
}

.title-section {
  text-align: center;
  margin-bottom: 60px;
}

.title-section h1 {
  font-size: 52px;
  font-weight: 700;
  color: #047857;
  margin-bottom: 15px;
}

.title-section p {
  font-size: 18px;
  color: #6b7280;
}

.contact-grid {
  display: flex;
  justify-content: space-between;
  gap: 30px;
  flex-wrap: nowrap;
}

.contact-card {
  flex: 1;
  background: white;
  border-radius: 18px;
  padding: 45px 30px;
  text-align: center;
  box-shadow: 0 4px 18px rgba(0,0,0,0.08);
  border: 1px solid #e5e7eb;
  transition: 0.3s;
}

.contact-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.12);
}

.icon {
  width: 80px;
  height: 80px;
  margin: auto;
  background: #d1fae5;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 34px;
  margin-bottom: 25px;
}

.contact-card h3 {
  font-size: 32px;
  color: #047857;
  margin-bottom: 18px;
}

.contact-card p {
  color: #374151;
  font-size: 18px;
  margin: 10px 0;
}

.info {
  margin-top: 25px;
}

.info p {
  color: #6b7280;
  font-size: 16px;
}

/* Responsive */
@media (max-width: 1024px) {
  .contact-grid {
    flex-wrap: wrap;
  }

  .contact-card {
    min-width: 300px;
  }
}

.contact-form {
  max-width: 600px;
  margin: 40px auto 0;
  background: #fff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
}

.contact-form h2 {
  text-align: center;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  font-weight: 600;
  margin-bottom: 6px;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
  outline: none;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: #3b82f6;
}

.contact-form button {
  width: 100%;
  padding: 10px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.contact-form button:hover {
  background: #2563eb;
}
</style>