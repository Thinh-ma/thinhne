<script setup>

// lấy user đang đăng nhập
const user = JSON.parse(
    localStorage.getItem('currentUser')
)

// logout
const logout = () => {

    localStorage.removeItem('currentUser')

    alert('Đăng xuất thành công')

    window.location.href = '/login'
}
</script>

<template>
    <nav class="navbar navbar-expand-lg custom-navbar">

        <div class="container-fluid">

            <a class="navbar-brand fw-bold text-white">
                👟 Sneaker Shop
            </a>

            <button class="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent">

                <span class="navbar-toggler-icon"></span>

            </button>

            <div class="collapse navbar-collapse"
                id="navbarSupportedContent">

                <!-- MENU -->
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">

                    <li class="nav-item">
                        <RouterLink class="nav-link" to="/">
                            Trang chủ
                        </RouterLink>
                    </li>

                    <li class="nav-item">
                        <RouterLink class="nav-link" to="/product">
                            Sản Phẩm
                        </RouterLink>
                    </li>

                    <li class="nav-item">
                        <RouterLink class="nav-link" to="/about">
                            About
                        </RouterLink>
                    </li>

                    <li class="nav-item">
                        <RouterLink class="nav-link" to="/contact">
                            Liên Hệ
                        </RouterLink>
                    </li>

                </ul>

                <!-- SEARCH -->
                <form class="d-flex me-3 search-box">

                    <input
                        class="form-control search-input me-2"
                        type="search"
                        placeholder="Search sneakers..."
                    >

                    <button class="btn btn-light btn-sm">
                        Search
                    </button>

                </form>

                <!-- USER -->
                <ul class="navbar-nav">

                    <li class="nav-item dropdown">

                        <a
                            class="nav-link dropdown-toggle user-box"
                            href="#"
                            role="button"
                            data-bs-toggle="dropdown"
                        >

                            <img
                                src="https://i.pinimg.com/736x/5b/11/1a/5b111acb80f942a5092c9f66e860ffdf.jpg"
                                class="rounded-circle me-2 avatar"
                                width="32"
                                height="32"
                            >

                            {{ user?.name }}

                        </a>

                        <ul class="dropdown-menu dropdown-menu-end shadow">

                            <li>
                                <h6 class="dropdown-header">
                                    {{ user?.email }}
                                </h6>
                            </li>

                            <li>
                                <a class="dropdown-item">
                                    Profile
                                </a>
                            </li>

                            <li>
                                <a class="dropdown-item">
                                    Settings
                                </a>
                            </li>

                            <li>
                                <a class="dropdown-item">
                                    Help
                                </a>
                            </li>

                            <li><hr class="dropdown-divider"></li>

                            <li>
                                <RouterLink class="dropdown-item" to="/">
                                    View Store
                                </RouterLink>
                            </li>

                            <li>
                                <button
                                    class="dropdown-item text-danger"
                                    @click="logout"
                                >
                                    Logout
                                </button>
                            </li>

                        </ul>

                    </li>

                </ul>

            </div>

        </div>

    </nav>
</template>

<style scoped>

/* NAVBAR */
.custom-navbar {
    background: linear-gradient(90deg, #111, #1f1f1f);
    padding: 12px 0;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

/* MENU */
.nav-link {
    color: #ddd !important;
    font-weight: 500;
    transition: 0.25s;
    margin-right: 6px;
}

.nav-link:hover {
    color: #fff !important;
    transform: translateY(-2px);
}

/* SEARCH */
.search-box {
    background: #2a2a2a;
    padding: 5px 10px;
    border-radius: 10px;
    align-items: center;
}

.search-input {
    background: transparent;
    border: none;
    color: white;
}

.search-input:focus {
    box-shadow: none;
    outline: none;
}

/* USER */
.user-box {
    display: flex;
    align-items: center;
    color: #fff !important;
    font-weight: 500;
}

/* AVATAR */
.avatar {
    border: 2px solid #fff;
    object-fit: cover;
}

/* DROPDOWN */
.dropdown-menu {
    border-radius: 12px;
    overflow: hidden;
}
</style>