<script setup>
import { ref } from 'vue'

const isLogin = ref(true)

// LOGIN
const loginForm = ref({
  email: '',
  password: ''
})

// REGISTER
const registerForm = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

// ĐĂNG NHẬP
const handleLogin = () => {

  // lấy user đã đăng ký
  const savedUser = JSON.parse(
    localStorage.getItem('user')
  )

  // chưa có tài khoản
  if (!savedUser) {
    alert('Chưa có tài khoản')
    return
  }

  // kiểm tra email + password
  if (
    loginForm.value.email === savedUser.email &&
    loginForm.value.password === savedUser.password
  ) {

    // lưu trạng thái login
    localStorage.setItem(
      'currentUser',
      JSON.stringify(savedUser)
    )

    alert('Đăng nhập thành công')

    // chuyển trang
    window.location.href = '/'

  } else {

    alert('Sai email hoặc mật khẩu')

  }
}

// ĐĂNG KÝ
const handleRegister = () => {

  // kiểm tra rỗng
  if (
    !registerForm.value.name ||
    !registerForm.value.email ||
    !registerForm.value.password ||
    !registerForm.value.confirmPassword
  ) {
    alert('Vui lòng nhập đầy đủ thông tin')
    return
  }

  // kiểm tra password
  if (
    registerForm.value.password !==
    registerForm.value.confirmPassword
  ) {
    alert('Mật khẩu không khớp')
    return
  }

  // lưu tài khoản
  localStorage.setItem(
    'user',
    JSON.stringify({
      name: registerForm.value.name,
      email: registerForm.value.email,
      password: registerForm.value.password
    })
  )

  alert('Đăng ký thành công')

  isLogin.value = true
}
</script>

<template>
  <div class="auth-wrapper">

    <div class="auth-box">

      <!-- LEFT -->
      <div class="left-side">

        <h1>
          {{ isLogin ? 'WELCOME BACK' : 'CREATE ACCOUNT' }}
        </h1>

        <p>
          {{
            isLogin
              ? 'Đăng nhập để vào hệ thống'
              : 'Tạo tài khoản mới'
          }}
        </p>

        <button @click="isLogin = !isLogin">
          {{ isLogin ? 'Đăng ký' : 'Đăng nhập' }}
        </button>

      </div>

      <!-- RIGHT -->
      <div class="right-side">

        <h2>
          {{ isLogin ? 'Login' : 'Register' }}
        </h2>

        <!-- LOGIN -->
        <form
          v-if="isLogin"
          @submit.prevent="handleLogin"
        >

          <input
            type="email"
            placeholder="Email"
            v-model="loginForm.email"
          />

          <input
            type="password"
            placeholder="Password"
            v-model="loginForm.password"
          />

          <button class="submit-btn">
            Login
          </button>

        </form>

        <!-- REGISTER -->
        <form
          v-else
          @submit.prevent="handleRegister"
        >

          <input
            type="text"
            placeholder="Full Name"
            v-model="registerForm.name"
          />

          <input
            type="email"
            placeholder="Email"
            v-model="registerForm.email"
          />

          <input
            type="password"
            placeholder="Password"
            v-model="registerForm.password"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            v-model="registerForm.confirmPassword"
          />

          <button class="submit-btn">
            Register
          </button>

        </form>

      </div>

    </div>
  </div>
</template>

<style scoped>
*{
  margin:0;
  padding:0;
  box-sizing:border-box;
  font-family:Arial;
}

.auth-wrapper{
  width:100%;
  min-height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background:#f5f5f5;
  padding:20px;
}

.auth-box{
  width:900px;
  min-height:500px;
  background:white;
  border-radius:20px;
  overflow:hidden;
  display:flex;
  box-shadow:0 5px 30px rgba(0,0,0,0.1);
}

.left-side{
  width:40%;
  background:linear-gradient(135deg,#16a34a,#22c55e);
  color:white;
  padding:50px 30px;
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:center;
  text-align:center;
}

.left-side h1{
  font-size:40px;
  margin-bottom:20px;
}

.left-side p{
  margin-bottom:25px;
}

.left-side button{
  padding:12px 30px;
  border:none;
  border-radius:30px;
  background:white;
  color:#16a34a;
  font-weight:bold;
  cursor:pointer;
}

.right-side{
  width:60%;
  padding:60px;
  display:flex;
  flex-direction:column;
  justify-content:center;
}

.right-side h2{
  font-size:40px;
  margin-bottom:30px;
  color:#16a34a;
}

form{
  display:flex;
  flex-direction:column;
}

input{
  padding:15px;
  margin-bottom:20px;
  border:1px solid #ddd;
  border-radius:10px;
  outline:none;
}

input:focus{
  border-color:#16a34a;
}

.submit-btn{
  padding:15px;
  border:none;
  border-radius:10px;
  background:#16a34a;
  color:white;
  font-weight:bold;
  cursor:pointer;
}

.submit-btn:hover{
  background:#15803d;
}
</style>