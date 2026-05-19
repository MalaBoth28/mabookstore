<script setup>
import { computed, onMounted, ref } from "vue"
import { ShoppingCart, Menu, X } from "lucide-vue-next"
import { useCartStore } from "../../stores/cart"

const cart = useCartStore()
const isMobileMenuOpen = ref(false)

onMounted(() => {
  cart.loadCart()
})

const countItem = computed(() => cart.items.length)

</script>

<template>
  <header class="shadow-sm bg-white sticky top-0 z-50">
    <div
      class="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between"
    >
      <!-- Logo -->
      <RouterLink 
        to="/"
        class="text-xl md:text-2xl font-bold text-[#6B4F3A]"
        @click="isMobileMenuOpen = false"
      >
        MaBookStore
      </RouterLink>

      <!-- Mobile Actions (Cart + Menu Toggle) -->
      <div class="flex items-center gap-5 md:hidden">
        <!-- Cart Mobile -->
        <RouterLink
          to="/cart"
          class="relative flex items-center hover:text-[#6B4F3A] transition cursor-pointer text-gray-700"
          active-class="text-[#6B4F3A]"
          @click="isMobileMenuOpen = false"
        >
          <ShoppingCart class="w-6 h-6" />
          <span
            v-if="countItem > 0"
            class="absolute -top-2 -right-3 min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow"
          >
            {{ countItem }}
          </span>
        </RouterLink>

        <!-- Menu Toggle -->
        <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="text-gray-700 hover:text-[#6B4F3A] transition">
          <Menu v-if="!isMobileMenuOpen" class="w-6 h-6" />
          <X v-else class="w-6 h-6" />
        </button>
      </div>

      <!-- Navigation Desktop -->
      <nav class="hidden md:flex items-center gap-6 font-medium">
        <RouterLink
          to="/"
          class="hover:text-[#6B4F3A] transition cursor-pointer"
          active-class="text-[#6B4F3A] font-semibold"
        >
          Home
        </RouterLink>

        <RouterLink
          to="/shop"
          class="hover:text-[#6B4F3A] transition cursor-pointer"
          active-class="text-[#6B4F3A] font-semibold"
        >
          Shop
        </RouterLink>

        <RouterLink
          to="/categories"
          class="hover:text-[#6B4F3A] transition cursor-pointer"
          active-class="text-[#6B4F3A] font-semibold"
        >
          Categories
        </RouterLink>

        <!-- Cart Desktop -->
        <RouterLink
          to="/cart"
          class="relative flex items-center hover:text-[#6B4F3A] transition cursor-pointer"
          active-class="text-[#6B4F3A] font-semibold"
        >
          <ShoppingCart class="w-6 h-6" />

          <!-- Badge -->
          <span
            v-if="countItem > 0"
            class="absolute -top-3 -right-4 min-w-[20px] h-5 px-1 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow"
          >
            {{ countItem }}
          </span>
        </RouterLink>
      </nav>
    </div>

    <!-- Mobile Menu Dropdown -->
    <div 
      v-if="isMobileMenuOpen" 
      class="md:hidden bg-white border-t shadow-lg absolute w-full left-0 z-40"
    >
      <nav class="flex flex-col p-4 gap-2 font-medium">
        <RouterLink
          to="/"
          class="block w-full px-4 py-3 hover:bg-[#FAF7F2] rounded-xl transition hover:text-[#6B4F3A] text-gray-700"
          active-class="text-[#6B4F3A] font-semibold bg-[#FAF7F2]"
          @click="isMobileMenuOpen = false"
        >
          Home
        </RouterLink>

        <RouterLink
          to="/shop"
          class="block w-full px-4 py-3 hover:bg-[#FAF7F2] rounded-xl transition hover:text-[#6B4F3A] text-gray-700"
          active-class="text-[#6B4F3A] font-semibold bg-[#FAF7F2]"
          @click="isMobileMenuOpen = false"
        >
          Shop
        </RouterLink>

        <RouterLink
          to="/categories"
          class="block w-full px-4 py-3 hover:bg-[#FAF7F2] rounded-xl transition hover:text-[#6B4F3A] text-gray-700"
          active-class="text-[#6B4F3A] font-semibold bg-[#FAF7F2]"
          @click="isMobileMenuOpen = false"
        >
          Categories
        </RouterLink>
      </nav>
    </div>
  </header>
</template>