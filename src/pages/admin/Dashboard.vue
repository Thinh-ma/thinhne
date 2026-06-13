<template>
  <div class="dashboard">

    <!-- Topbar -->
    <div class="topbar">

      <h1 class="title">Dashboard</h1>

      <div class="profile-area">

        <!-- Bell -->
        <div class="bell">
          🔔
          <span class="dot"></span>
        </div>

        <!-- Avatar -->
        <div class="avatar" @click="toggleDropdown">
          D
        </div>

      </div>

    </div>

    <!-- Dropdown Card -->
    <div v-if="showDropdown" class="card">

      <!-- User -->
      <div class="user-info">

        <div class="avatar big">
          D
        </div>

        <div>
          <h3>DaoHere</h3>
          <p>daohere@mail.com</p>
        </div>

        <span class="plan">
          Growth Plan
        </span>

      </div>

      <!-- Menu -->
      <div class="menu">

        <div class="item">
          ⚙️ Settings
        </div>

        <div class="item logout">
          🚪 Sign Out
        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const showDropdown = ref(false)

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value
}
</script>

<style scoped>

.dashboard{
  min-height: 100vh;
  background: #f5f5f5;
  padding: 25px;
  position: relative;
}

/* Topbar */
.topbar{
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Title */
.title{
  color: #1c8d33;
  font-size: 35px;
  font-weight: bold;
}

/* Right */
.profile-area{
  display: flex;
  align-items: center;
  gap: 20px;
}

/* Bell */
.bell{
  position: relative;
  font-size: 28px;
  cursor: pointer;
}

.dot{
  width: 10px;
  height: 10px;
  background: red;
  border-radius: 50%;
  position: absolute;
  top: 0;
  right: 0;
}

/* Avatar */
.avatar{
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #1c8d33;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: bold;
  cursor: pointer;
}

.big{
  width: 58px;
  height: 58px;
  font-size: 28px;
}

/* Card */
.card{
  width: 340px;
  background: white;
  border-radius: 22px;
  padding: 20px;
  position: absolute;
  top: 90px;
  right: 25px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
}

/* User */
.user-info{
  display: flex;
  align-items: center;
  gap: 15px;
  border-bottom: 1px solid #eee;
  padding-bottom: 20px;
}

.user-info h3{
  margin: 0;
  font-size: 28px;
}

.user-info p{
  margin-top: 5px;
  color: gray;
}

/* Plan */
.plan{
  margin-left: auto;
  color: #1c8d33;
  font-weight: bold;
  font-size: 14px;
}

/* Menu */
.menu{
  margin-top: 15px;
}

.item{
  padding: 16px;
  border-radius: 12px;
  font-size: 18px;
  cursor: pointer;
  transition: 0.3s;
}

.item:hover{
  background: #f5f5f5;
}

.logout{
  color: #cc5a2e;
}

</style>