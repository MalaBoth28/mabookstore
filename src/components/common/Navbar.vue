<script setup>
import { computed, onMounted, ref } from "vue"
import { ShoppingCart } from "lucide-vue-next"
import { useCartStore } from "../../stores/cart"

const cart = useCartStore()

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
        class="text-2xl font-bold text-[#6B4F3A]">
        MaBookStore
      </RouterLink>

      <!-- Navigation -->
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

        <!-- Cart -->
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
  </header>
</template>