<script setup>
import { ref, onMounted, watch } from 'vue'
import axios from 'axios'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const form = ref({
  id: '',
  name: '',
  slug: '',
  description: '',
  status: 1
})

const loading = ref(false)

// LOAD CATEGORY
const loadCategory = async () => {
  const id = route.params.id
  if (!id) return

  loading.value = true

  try {
    const res = await axios.get(
      `http://localhost:3000/categories/${id}`
    )

    form.value = {
      id: res.data.id,
      name: res.data.name ?? '',
    
      status: res.data.status ?? 1
    }

  } catch (error) {
    console.log(error)
    alert('Không tìm thấy danh mục')
    router.push('/categorylist')
  } finally {
    loading.value = false
  }
}

// UPDATE CATEGORY
const updateCategory = async () => {
  try {
    await axios.put(
      `http://localhost:3000/categories/${route.params.id}`,
      form.value
    )

    alert('Cập nhật thành công')
    router.push('/categorylist')

  } catch (error) {
    console.log(error)
    alert('Cập nhật thất bại')
  }
}

watch(() => route.params.id, loadCategory)

onMounted(loadCategory)
</script>

<template>
  <div class="page">

    <!-- HEADER -->
    <div class="topbar">
      <h2>QUẢN LÝ DANH MỤC</h2>

      <div class="breadcrumb">
        <span>Trang chủ</span>
        <span>/</span>
        <span>Sửa danh mục</span>
      </div>
    </div>

    <!-- FORM -->
    <div class="wrapper">
      <div class="form-card">

        <div class="form-header">
          <h1>Sửa danh mục</h1>
        </div>

        <div class="form-body">

          <!-- ID (KHÔNG SỬA) -->
          <div class="form-group">
            <label>ID</label>
            <input
              type="text"
              v-model="form.id"
              disabled
            />
          </div>

          <!-- NAME -->
          <div class="form-group">
            <label>Tên danh mục*</label>
            <input
              type="text"
              v-model="form.name"
              placeholder="Nhập tên danh mục..."
            />
          </div>

          <!-- SLUG -->

          <!-- DESCRIPTION -->
          

          <!-- STATUS -->
          <div class="form-group">
            <label>Trạng thái*</label>

            <select v-model.number="form.status">
              <option :value="1">Hiển thị</option>
              <option :value="0">Ẩn</option>
            </select>
          </div>

        </div>

        <!-- FOOTER -->
        <div class="form-footer">

          <button
            class="btn-back"
            @click="$router.push('/categorylist')"
          >
            Quay lại
          </button>

          <button
            class="btn-save"
            @click="updateCategory"
          >
            Cập nhật
          </button>

        </div>

      </div>
    </div>

  </div>
</template>

<style scoped>
.page{
  min-height:100vh;
  background:#f4f6f9;
  padding:25px;
  font-family:Arial,sans-serif;
}

.topbar{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:20px;
}

.topbar h2{
  margin:0;
  font-size:28px;
  color:#444;
}

.breadcrumb{
  display:flex;
  gap:8px;
  color:#888;
  font-size:14px;
}

.wrapper{
  width:100%;
}

.form-card{
  width:100%;
  background:white;
  border-radius:10px;
  overflow:hidden;
  box-shadow:0 2px 10px rgba(0,0,0,0.08);
}

.form-header{
  padding:20px 25px;
  border-bottom:1px solid #eee;
}

.form-header h1{
  margin:0;
  font-size:24px;
  color:#444;
}

.form-body{
  padding:25px;
}

.form-group{
  margin-bottom:22px;
  display:flex;
  flex-direction:column;
}

.form-group label{
  margin-bottom:10px;
  font-weight:600;
  color:#555;
}

.form-group input,
.form-group textarea,
.form-group select{
  width:100%;
  padding:13px 15px;
  border:1px solid #ddd;
  border-radius:6px;
  font-size:15px;
  outline:none;
  transition:0.3s;
  box-sizing:border-box;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus{
  border-color:#5b73e8;
  box-shadow:0 0 5px rgba(91,115,232,0.2);
}

.form-footer{
  padding:20px 25px;
  border-top:1px solid #eee;
  display:flex;
  gap:10px;
}

.btn-back,
.btn-save{
  border:none;
  padding:12px 20px;
  border-radius:6px;
  font-size:15px;
  cursor:pointer;
  transition:0.3s;
}

.btn-back{
  background:#ff7a45;
  color:white;
}

.btn-save{
  background:#5b73e8;
  color:white;
}

.btn-back:hover,
.btn-save:hover{
  opacity:0.9;
}
</style>