<template>
  <div class="sidebar">
    
    <!-- Logo -->
    <div class="logo">
      <span class="green">ea</span>market
    </div>

    <!-- Menu -->
  <ul class="menu">

  <li>
    <RouterLink to="/admin" class="menu-link active">
      <span class="icon">🏠</span>
      Dashboard
    </RouterLink>
  </li>

  <li>
    <RouterLink to="/admin/productlist" class="menu-link">
      <span class="icon">👤</span>
     Danh Sách Sản Phẩm 
    </RouterLink>
  </li>

  <li>
    <RouterLink to="/categorylist" class="menu-link">
      <span class="icon">🛠️</span>
    Danh Sách Danh Mục 
    </RouterLink>
  </li>

  <li>
    <RouterLink to="/admin/settings" class="menu-link">
      <span class="icon">⚙️</span>
      Settings
    </RouterLink>
  </li>

</ul>

  </div>
</template>

<script setup>
</script>

<style scoped>

.sidebar{
  width: 250px;
  height: 100vh;
  background: #fff;
  box-shadow: 0 0 10px rgba(0,0,0,0.1);
  padding-top: 20px;
}

/* Logo */
.logo{
  font-size: 34px;
  font-weight: bold;
  padding: 20px 30px;
  border-bottom: 1px solid #eee;
  color: #333;
}

.green{
  color: #1fa339;
}

/* Menu */
.menu{
  list-style: none;
  padding: 20px 0;
  margin: 0;
}

.menu li{
  margin-bottom: 5px;
}

.menu-link{
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 16px 30px;
  text-decoration: none;
  color: #666;
  font-size: 18px;
  transition: 0.3s;
}

.menu-link:hover{
  background: #f5f5f5;
}

.menu-link.active{
  color: #1fa339;
  background: #f3fff5;
  border-left: 5px solid #1fa339;
  font-weight: 600;
}

.icon{
  font-size: 22px;
}

.icon{
  font-size: 22px;
}

</style>