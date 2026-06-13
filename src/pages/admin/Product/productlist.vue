<template>
  <div class="product-page">

    <!-- HEADER -->
    <div class="top-header">

      <div>
        <h2>QUẢN LÝ SẢN PHẨM</h2>
        <p>Danh sách tất cả sản phẩm</p>
      </div>

      <button class="add-btn">
        + Thêm sản phẩm
      </button>

    </div>

    <!-- CARD -->
    <div class="product-card">

      <div class="table-responsive">

        <table class="custom-table">

          <thead>

            <tr>
              <th>ID</th>
              <th>Ảnh</th>
              <th>Tên sản phẩm</th>
              <th>Giá</th>
              <th>Số lượng</th>
              <th>Danh mục</th>
              <th>Hành động</th>
            </tr>

          </thead>

          <tbody>

            <tr
              v-for="item in products"
              :key="item.id"
            >

              <td>
                #{{ item.id }}
              </td>

              <td>

                <img
                  :src="item.image"
                  class="product-image"
                >

              </td>

              <td class="product-name">
                {{ item.name }}
              </td>

              <td class="price">
                {{ Number(item.price).toLocaleString() }} đ
              </td>

              <td>

                <span class="quantity-badge">
                  {{ item.quantity }}
                </span>

              </td>

              <td>

                <span class="category-badge">
                  {{ getCategoryName(item.category_id) }}
                </span>

              </td>

              <td>

                <div class="action-buttons">
<router-link 
  :to="`/admin/productedit/${item.id}`" 
  class="edit-btn text-decoration-none d-inline-block text-center"
>
  Sửa
</router-link>

                  <button
                    class="delete-btn"
                    @click="remove(item.id)"
                  >
                    Xóa
                  </button>

                </div>

              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import { ProductService } from '../../../services/products.services.js'
import { CategoryService } from '../../../services/categories.services.js'

const products = ref([])
const categories = ref([])

const productService = new ProductService()
const categoryService = new CategoryService()

// LOAD DATA
const loadData = async () => {
  try {
    const [p, c] = await Promise.all([
      productService.list(),
      categoryService.list()
    ])

    products.value = p?.data || p || []
    categories.value = c?.data || c || []

  } catch (error) {
    console.error('Lỗi tải dữ liệu:', error)
  }
}

// ✅ FIX QUAN TRỌNG: ép kiểu string để match chắc chắn
const getCategoryName = (id) => {
  const category = categories.value.find(
    c => String(c.id) === String(id)
  )

  return category?.name || '---'
}

// DELETE
const remove = async (id) => {
  if (confirm('Bạn có chắc muốn xóa?')) {
    await productService.delete(id)

    products.value = products.value.filter(
      p => String(p.id) !== String(id)
    )
  }
}

onMounted(loadData)
</script>

<style scoped>
.product-page{
  padding:20px;
  background:#f5f5f5;
  min-height:100vh;
}

.top-header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:20px;
}

.top-header h2{
  font-size:28px;
  color:#333;
}

.add-btn{
  border:none;
  background:#2563eb;
  color:white;
  padding:10px 18px;
  border-radius:6px;
  cursor:pointer;
}

.product-card{
  background:white;
  padding:20px;
  border-radius:10px;
  box-shadow:0 2px 8px rgba(0,0,0,0.08);
}

.custom-table{
  width:100%;
  border-collapse:collapse;
}

.custom-table th{
  background:#f1f1f1;
  padding:14px;
  text-align:left;
}

.custom-table td{
  padding:14px;
  border-top:1px solid #eee;
}

.product-image{
  width:60px;
  height:60px;
  object-fit:cover;
  border-radius:6px;
}

.price{
  color:red;
  font-weight:bold;
}

.action-buttons{
  display:flex;
  gap:8px;
}

.edit-btn{
  border:none;
  background:orange;
  color:white;
  padding:8px 12px;
  border-radius:5px;
  cursor:pointer;
}

.delete-btn{
  border:none;
  background:red;
  color:white;
  padding:8px 12px;
  border-radius:5px;
  cursor:pointer;
}
</style>