<template>
  <div class="p-6">

    <div class="page-breadcrumb mb-6">
      <h4 class="page-title text-2xl font-bold">QUẢN LÝ DANH MỤC</h4>
    </div>

    <div class="card bg-white shadow-lg rounded-lg">
      <div class="card-body p-6">

        <div class="flex justify-between items-center mb-5">
          <h5 class="text-xl font-semibold">Danh sách danh mục</h5>

          <router-link
            to="/categoryadd"
            class="btn btn-success text-white px-4 py-2 rounded"
          >
            + Thêm danh mục
          </router-link>
        </div>

        <!-- TABLE -->
        <div class="table-responsive">
          <table class="table table-striped table-hover w-full">

            <thead>
              <tr>
                <th>ID</th>
                <th>Tên danh mục</th>
                <th>Trạng thái</th>
                <th class="text-center">Hành động</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="item in categories" :key="item.id">

                <td>{{ item.id }}</td>

                <td class="fw-semibold">
                  {{ item.name }}
                </td>

                <td>
                  <span
                    class="badge"
                    :class="item.status === 1 ? 'bg-success' : 'bg-secondary'"
                  >
                    {{ item.status === 1 ? 'Hiển thị' : 'Ẩn' }}
                  </span>
                </td>

                <td class="text-center">

                <RouterLink
  :to="`/categoryEdit/${item.id}`"
  class="btn btn-warning btn-sm me-2"
>
  Sửa
</RouterLink>
                  <button
                    class="btn btn-danger btn-sm"
                    @click="deleteCategory(item.id)"
                  >
                    Xóa
                  </button>

                </td>

              </tr>
            </tbody>

          </table>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const categories = ref([])

// LOAD DATA
const loadCategories = async () => {
  try {
    const res = await axios.get('http://localhost:3000/categories')
    categories.value = res.data
  } catch (error) {
    console.error('Lỗi load categories:', error)
  }
}

// DELETE
const deleteCategory = async (id) => {
  try {
    await axios.delete(`http://localhost:3000/categories/${id}`)
    categories.value = categories.value.filter(item => item.id !== id)
  } catch (error) {
    console.error('Lỗi xóa:', error)
  }
}

onMounted(loadCategories)
</script>

<style scoped>
.table th, .table td {
  vertical-align: middle;
}

.badge {
  padding: 6px 10px;
  border-radius: 8px;
  font-size: 13px;
}
</style>