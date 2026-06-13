<script setup>
import Banner from './Banner.vue'

const products = [
  {
    name: "Nike Air Force 1",
    price: "$120",
    img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1200&q=80",
    desc: "Classic white sneaker, easy to match every outfit."
  },
  {
    name: "Adidas Ultraboost",
    price: "$150",
    img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1200&q=80",
    desc: "Running shoes with ultra comfort and boost cushioning."
  },
  {
    name: "Nike Jordan Retro",
    price: "$180",
    img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1200&q=80",
    desc: "Legendary basketball sneaker with street style."
  },
  {
    name: "Puma RS-X",
    price: "$110",
    img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=1200&q=80",
    desc: "Bold design with chunky retro style."
  },
  {
    name: "New Balance 550",
    price: "$130",
    img: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba9?auto=format&fit=crop&w=1200&q=80",
    desc: "Vintage basketball sneaker, simple and clean look."
  },
  {
    name: "Converse Chuck Taylor",
    price: "$85",
    img: "https://product.hstatic.net/200000581855/product/giay_nike_air_jordan_1_elevate__22panda_22_dh7004-10911_c5c4ff13735443ca837fd92dc04d8481_grande.jpeg",
    desc: "Iconic canvas sneaker, timeless fashion style."
  },
  {
    name: "Nike Dunk Low",
    price: "$140",
    img: "https://product.hstatic.net/200000581855/product/giay_nike_air_force_1__07_white_metallic_silver_dd8959-1048_66e2095224704903b28dd1da713e06c4_master.png",
    desc: "Streetwear favorite with clean colorways."
  },
  {
    name: "Yeezy Boost 350",
    price: "$220",
    img: "https://product.hstatic.net/200000581855/product/giay_new_balance_pro_court_beige_navy_proctccf__3__4c91e81dbd7a47c0b00501dd2ef8ea42_master.jpg",
    desc: "Premium comfort sneaker with modern minimal design."
  }
]
</script>

<template>

  <Banner />

  <!-- TITLE -->
  <div class="d-flex justify-content-between align-items-center mt-5">
    <h3 class="fw-bold">FEATURED SNEAKERS</h3>
    <button class="btn btn-outline-dark btn-sm">VIEW ALL</button>
  </div>

  <!-- PRODUCTS -->
  <div class="row">

    <div
      class="col-xl-3 col-md-4 mt-3"
      v-for="(item, index) in products"
      :key="index"
    >
      <div class="card sneaker-card">

        <img :src="item.img" class="card-img-top sneaker-img">

        <div class="card-body">

          <h5 class="card-title">{{ item.name }}</h5>

          <p class="card-text two-line-ellipsis">
            {{ item.desc }}
          </p>

          <div class="d-flex justify-content-between align-items-center">
            <span class="price">{{ item.price }}</span>
            <a href="#" class="btn btn-dark btn-sm">Buy</a>
          </div>

        </div>

      </div>
    </div>

  </div>

  <!-- BANNER -->
  <div class="row mt-4">

    <div class="col-md-6 mt-3">
      <div class="card banner-card">
        <img
          src="https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1200&q=80"
          class="banner-img"
        >
      </div>
    </div>

    <div class="col-md-6 mt-3">
      <div class="card banner-card">
       <img
  src="https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1200&q=80"
  class="banner-img"
/>
      </div>
    </div>

  </div>

</template>

<style scoped>

.sneaker-card {
  border: none;
  border-radius: 16px;
  overflow: hidden;
  transition: 0.3s;
}

.sneaker-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 18px 35px rgba(0,0,0,0.12);
}

.sneaker-img {
  height: 220px;
  object-fit: cover;
}

.two-line-ellipsis {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  color: #666;
  font-size: 14px;
}

.price {
  font-weight: bold;
  color: #111;
}

.banner-card {
  border: none;
  border-radius: 16px;
  overflow: hidden;
}

.banner-img {
  height: 350px;
  width: 100%;
  object-fit: cover;
  transition: 0.3s;
}

.banner-img:hover {
  transform: scale(1.03);
}

</style>