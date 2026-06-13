<script setup>
import Sidebar from '../../components/admin/Sidebar.vue'
import Header from '../../components/admin/Header.vue'
</script>

<template>
    <div class="row w-100"> 
        <div class="col-2 p-0">
            <Sidebar></Sidebar>
        </div>
        <div class="col-10 p-0">
            <Header></Header>
            <RouterView></RouterView>
        </div>
    </div>
</template>