<script setup>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios'; 
import Banner from './Banner.vue';

// Khai báo các biến reactive để chứa dữ liệu gốc từ DB
const categories = ref([]); 
const products = ref([]);    

// Hàm gọi API lấy dữ liệu từ json-server
const fetchData = async () => {
  try {
    const resCategory = await axios.get('http://localhost:3000/categories');
    categories.value = resCategory.data;
    
    const resProducts = await axios.get('http://localhost:3000/products');
    products.value = resProducts.data;
  } catch (error) {
    console.error("Lỗi khi kết nối với Database:", error);
  }
};

// HÀM TỰ ĐỘNG ĐẾM SỐ LƯỢNG SẢN PHẨM TRONG DANH MỤC
const categoriesWithCount = computed(() => {
  return categories.value.map(cat => {
    // Đếm số sản phẩm có category_id trùng với id của danh mục hiện tại
    const count = products.value.filter(prod => String(prod.category_id) === String(cat.id)).length;
    return {
      ...cat,
      count: count // Gán số lượng đếm được vào danh mục
    };
  });
});

onMounted(() => {
  fetchData();
});
</script>

<template>
  <div>
    <Banner />

    <div class="container my-5">
      <div class="row">
        
        <div class="col-lg-3 pe-lg-4">
          
          <div class="filter-section mb-4">
            <h5 class="fw-bold mb-3">Danh mục sản phẩm</h5>
            <div class="filter-list">
              <div v-for="cat in categoriesWithCount" :key="cat.id" class="form-check mb-2">
                <input class="form-check-input" type="checkbox" :id="'cat-' + cat.id">
                <label class="form-check-label d-flex justify-content-between align-items-center w-100" :for="'cat-' + cat.id">
                  {{ cat.name }}
                  <span class="text-muted small">({{ cat.count }})</span>
                </label>
              </div>
              <p v-if="categories.length === 0" class="text-muted small">Đang tải danh mục...</p>
            </div>
          </div>

          <hr class="my-4">

          <div class="filter-section mb-4">
            <h5 class="fw-bold mb-3">Lọc Giá</h5>
            <div class="form-check mb-2">
              <input class="form-check-input" type="checkbox" id="price-1">
              <label class="form-check-label" for="price-1">Dưới 500.000₫</label>
            </div>
          </div>
        </div>

        <div class="col-lg-9">
          
          <div class="d-flex justify-content-between align-items-center mb-5">
            <div>
              <h2 class="fw-bold">Sản phẩm nổi bật</h2>
              <p class="text-muted mb-0">Khám phá các bộ sưu tập sneaker mới nhất</p>
            </div>

            <div class="d-flex align-items-center gap-2">
              <span class="text-nowrap small text-muted">Sắp xếp:</span>
              <select class="form-select form-select-sm rounded-3" style="width: 160px;">
                <option>Tên: A-Z</option>
                <option>Giá: Thấp đến Cao</option>
                <option>Giá: Cao đến Thấp</option>
              </select>
            </div>
          </div>

          <div class="row g-4">
            <div 
              v-for="product in products" 
              :key="product.id" 
              class="col-lg-4 col-md-6"
            >
              <div class="card sneaker-card h-100 position-relative">
                
                <div class="img-container">
                  <img
                    :src="product.image"
                    class="card-img-top sneaker-img"
                    :alt="product.name"
                  >
                </div>

                <div class="card-body d-flex flex-column justify-content-between">
                  <div>
                    <h6 class="fw-bold text-truncate-2" :title="product.name">
                      {{ product.name }}
                    </h6>
                    <p class="text-muted small mb-1">
                      Số lượng kho: {{ product.quantity }}
                    </p>
                  </div>

                  <div class="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <h5 class="fw-bold text-dark mb-0">
                        {{ Number(product.price).toLocaleString('vi-VN') }}₫
                      </h5>
                    </div>
                    <button class="btn btn-dark btn-sm px-3 rounded-2">
                      Thêm
                    </button>
                  </div>
                </div>

              </div>
            </div>

            <div v-if="products.length === 0" class="col-12 text-center py-5">
              <p class="text-muted">Đang tải danh sách sản phẩm...</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.sneaker-card {
  border: none;
  border-radius: 14px;
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
}

.sneaker-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
}

.sneaker-img {
  height: 220px;
  object-fit: cover;
  width: 100%;
}

.card-body {
  padding: 18px;
}

.text-truncate-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;  
  overflow: hidden;
}

.btn-dark {
  border-radius: 8px;
}

.form-check-input:checked {
  background-color: #212529;
  border-color: #212529;
}
</style>