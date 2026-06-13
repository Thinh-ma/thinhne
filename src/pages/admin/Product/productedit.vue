<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ProductService } from '../../../services/products.services.js'
import { CategoryService } from '../../../services/categories.services.js'

const route = useRoute()
const router = useRouter()

const productId = route.params.id

const productService = new ProductService()
const categoryService = new CategoryService()

const categories = ref([])
const isSubmitting = ref(false)
const loading = ref(true)

const form = ref({
  name: '',
  price: 0,
  quantity: 0,
  image: '',
  category_id: ''
})

/* ================= LOAD DATA ================= */
const loadData = async () => {
  try {
    loading.value = true

    const [cateRes, productRes] = await Promise.all([
      categoryService.list(),
      productService.getById(productId)
    ])

    categories.value = cateRes?.data || cateRes || []

    const product = productRes?.data || productRes

    if (!product) {
      alert('Không tìm thấy sản phẩm')
      router.push('/admin/productList')
      return
    }

    form.value = {
      name: product.name || '',
      price: Number(product.price) || 0,
      quantity: Number(product.quantity) || 0,
      image: product.image || '',
      category_id: String(product.category_id) // 👈 FIX QUAN TRỌNG
    }

  } catch (err) {
    console.log(err)
    alert('Lỗi load dữ liệu')
  } finally {
    loading.value = false
  }
}
const handleFileUpload = (event) => {
  const file = event.target.files[0]

  if (!file) return

  const reader = new FileReader()

  reader.onload = (e) => {
    form.value.image = e.target.result // base64 image
  }

  reader.readAsDataURL(file)
}

/* ================= UPDATE ================= */
const handleSubmit = async () => {
  if (!form.value.name || !form.value.price || !form.value.category_id) {
    alert('Vui lòng nhập đủ dữ liệu')
    return
  }

  try {
    isSubmitting.value = true

    await productService.update(productId, {
      name: form.value.name,
      price: Number(form.value.price),
      quantity: Number(form.value.quantity),
      image: form.value.image,
      category_id: String(form.value.category_id)
    })

    alert('Cập nhật thành công')
    router.push('/admin/productList')

  } catch (err) {
    console.log(err)
    alert('Update lỗi')
  } finally {
    isSubmitting.value = false
  }
}

onMounted(loadData)
</script>
<template>
  <div class="product-page">

    <!-- HEADER -->
    <div class="top-header">
      <div>
        <h2>EDIT SẢN PHẨM</h2>
        <p>Chỉnh sửa thông tin sản phẩm</p>
      </div>
    </div>

    <!-- CARD -->
    <div class="product-card">

      <div v-if="loading" class="loading">
        ⏳ Đang tải dữ liệu...
      </div>

      <form v-else @submit.prevent="handleSubmit">

        <div class="form-group">
          <label>Tên sản phẩm</label>
          <input v-model="form.name" class="form-control">
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Giá</label>
            <input v-model.number="form.price" type="number" class="form-control">
          </div>

          <div class="form-group">
            <label>Số lượng</label>
            <input v-model.number="form.quantity" type="number" class="form-control">
          </div>
        </div>

        <div class="form-group">
          <label>Danh mục</label>
          <select v-model="form.category_id" class="form-control">
            <option value="">-- chọn danh mục --</option>
            <option v-for="c in categories" :key="c.id" :value="String(c.id)">
              {{ c.name }}
            </option>
          </select>
        </div>

        <div class="form-group">
          <label>Ảnh sản phẩm</label>
          <input type="file" class="form-control" @change="handleFileUpload">
        </div>

        <div v-if="form.image" class="preview-box">
          <img :src="form.image" />
        </div>

        <button class="save-btn" :disabled="isSubmitting">
          💾 Lưu thay đổi
        </button>

      </form>

    </div>
  </div>
</template>
<style scoped>
.product-page {
  padding: 30px;
  background: #f4f6f9;
  min-height: 100vh;
  font-family: Arial;
}

/* HEADER */
.top-header {
  margin-bottom: 20px;
}

.top-header h2 {
  font-size: 26px;
  font-weight: 700;
  color: #1f2937;
}

.top-header p {
  color: #6b7280;
}

/* CARD */
.product-card {
  background: #fff;
  padding: 25px;
  border-radius: 14px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}

/* FORM */
.form-group {
  margin-bottom: 15px;
}

label {
  font-weight: 600;
  font-size: 14px;
  color: #374151;
  display: block;
  margin-bottom: 6px;
}

.form-control {
  width: 100%;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  transition: 0.2s;
  font-size: 14px;
}

.form-control:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

/* ROW */
.form-row {
  display: flex;
  gap: 15px;
}

.form-row .form-group {
  flex: 1;
}

/* PREVIEW */
.preview-box {
  margin-top: 10px;
  display: flex;
  justify-content: center;
}

.preview-box img {
  width: 140px;
  height: 140px;
  object-fit: cover;
  border-radius: 10px;
  border: 1px solid #eee;
}

/* BUTTON */
.save-btn {
  width: 100%;
  margin-top: 15px;
  background: #2563eb;
  color: #fff;
  padding: 12px;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}

.save-btn:hover {
  background: #1d4ed8;
}

.save-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* LOADING */
.loading {
  text-align: center;
  padding: 40px;
  color: #6b7280;
}
</style>