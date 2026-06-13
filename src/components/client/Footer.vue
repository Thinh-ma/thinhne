<template>
  <footer class="footer">

    <div class="container py-5">

      <div class="row">

        <!-- BRAND -->
        <div class="col-lg-3 col-md-6 mb-4">
          <h5 class="fw-bold text-white">👟 Sneaker Shop</h5>
          <p class="text-muted">
            Cửa hàng giày sneaker chính hãng, cập nhật xu hướng thời trang mới nhất.
          </p>
        </div>

        <!-- LINKS -->
        <div class="col-lg-3 col-md-6 mb-4">
          <h6 class="text-white mb-3">Quick Links</h6>
          <ul class="list-unstyled footer-link">
            <li><a href="#">Home</a></li>
            <li><a href="#">Products</a></li>
            <li><a href="#">Categories</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <!-- SUPPORT -->
        <div class="col-lg-3 col-md-6 mb-4">
          <h6 class="text-white mb-3">Support</h6>
          <ul class="list-unstyled footer-link">
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Return Policy</a></li>
            <li><a href="#">Help Center</a></li>
          </ul>
        </div>

        <!-- CONTACT -->
        <div class="col-lg-3 col-md-6 mb-4">
          <h6 class="text-white mb-3">Contact</h6>
          <p class="text-muted mb-1">📍 Vietnam</p>
          <p class="text-muted mb-1">📞 0123 456 789</p>
          <p class="text-muted">✉ support@sneakershop.com</p>
        </div>

      </div>

      <hr class="border-secondary">

      <p class="text-center text-muted mb-0">
        © 2025 Sneaker Shop. All Rights Reserved.
      </p>

    </div>

  </footer>
</template>

<style scoped>

.footer {
  background: #111;
  margin-top: 50px;
}

/* LINK */
.footer-link li {
  margin-bottom: 8px;
}

.footer-link a {
  color: #aaa;
  text-decoration: none;
  transition: 0.3s;
}

.footer-link a:hover {
  color: #fff;
  padding-left: 5px;
}

/* TEXT */
.text-muted {
  color: #aaa !important;
}

hr {
  opacity: 0.2;
}

</style>