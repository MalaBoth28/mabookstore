<script setup>
  import Navbar from '../common/Navbar.vue';
  import Footer from '../common/Footer.vue';
  import { computed, ref } from 'vue';

  const items = ref(JSON.parse(localStorage.getItem("carts")) || []);
  const countItems = computed(() => items.value.length);

  const removeItem = (id) => {
    items.value = items.value.filter(item => item.id !== id)

    localStorage.setItem("carts", JSON.stringify(items.value))
  };

  const itemLabel = computed(() => {
    const count = countItems.value

    if (count === 0) return "0 Item"
    if (count === 1) return "1 Item"
    return `${count} Items`
  });

  const syncCart = () => {
    localStorage.setItem("carts", JSON.stringify(items.value))
  }

  const increase = (item) => {
    item.qty += 1
    item.subTotal = item.price * item.qty
    syncCart()
  }

  const decrease = (item) => {
    if (item.qty > 1) {
      item.qty -= 1
      item.subTotal = item.price * item.qty
      syncCart()
    }
  }

  const subTotal = computed(() => {
    return items.value.reduce((total, item) => {
      return total + item.price * item.qty
    }, 0)
  });

</script>
<template>
  <div class="min-h-screen bg-[#FAF7F2] text-gray-800 flex flex-col">
    
    <Navbar />

    <main class="py-10">

      <div class="max-w-7xl mx-auto px-4">

        <!-- PAGE TITLE -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-[#6B4F3A]">Checkout</h1>
          <p class="text-gray-500 text-sm">Review your order before payment</p>
        </div>

        <!-- LAYOUT LIST + FLOAT SUMMARY -->
        <div class="grid lg:grid-cols-3 gap-10">

          <!-- LEFT: SCROLL LIST CARD -->
          <div class="lg:col-span-2">

            <div class="bg-white rounded-3xl shadow-sm">

              <!-- HEADER INSIDE CARD -->
              <div class="px-6 py-4 border-b border-[#6B4F3A] text-[#6B4F3A] flex justify-between items-center">
                <h2 class="font-semibold text-lg">Your Items</h2>
                <span class="text-sm bg-gray-100 px-3 py-1 rounded-full">
                  {{ itemLabel }} 
                </span>
              </div>

              <!-- SCROLL AREA -->
              <div class="relative">

                <!-- EMPTY STATE -->
                <div v-if="items.length === 0" class="text-center py-10 text-gray-400">
                  <div class="text-4xl mb-2">🛒</div>
                  <p class="font-medium">Your cart is empty</p>
                  <p class="text-sm">Add some items to continue</p>
                </div>

                <!-- ITEMS LIST -->
                  <div
                    v-else
                    class="max-h-[65vh] overflow-y-auto custom-scroll divide-y"
                  >

                  <div
                    v-for="item in items"
                    :key="item.id"
                    class="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition"
                  >

                    <div class="flex items-center gap-4">

                      <img
                        :src="item.image"
                        class="w-16 h-16 rounded-xl object-cover"
                      />

                      <div>
                        <h3 class="font-medium">{{ item.name }}</h3>
                        <p class="text-sm text-gray-500">${{ item.price.toFixed(2) }}</p>

                        <div class="flex items-center gap-2 mt-2">

                          <button 
                             @click="decrease(item)"
                            class="w-8 h-8 rounded-lg border hover:bg-gray-100"
                          >-</button>

                          <span class="w-6 text-center">{{ item.qty }}</span>

                          <button 
                            @click="increase(item)"
                            class="w-8 h-8 rounded-lg border hover:bg-gray-100 cursor-pointer"
                          >+</button>

                        </div>
                      </div>

                    </div>

                    <div class="text-right">
                      <p class="font-semibold">${{ item.subTotal.toFixed(2)  }}</p>

                      <button
                        @click="removeItem(item.id)"
                        class="text-xs text-red-500 mt-1 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>

                  </div>

                </div>
              </div>

            </div>
          </div>

          <!-- RIGHT: FLOATING SUMMARY -->
          <div class="lg:col-span-1">

            <div class="sticky top-10 bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg p-6 border border-[#6B4F3A]">

              <h2 class="text-lg font-semibold mb-6 text-[#6B4F3A]">Order Summary</h2>

              <div class="space-y-3 text-sm">

                <div class="flex justify-between">
                  <span class="text-gray-500">Subtotal</span>
                  <p>${{ subTotal.toFixed(2) }}</p> 
                </div>

                <div class="flex justify-between">
                  <span class="text-gray-500">Tax</span>
                  <span>$0.00</span>
                </div>

                <div class="flex justify-between">
                  <span class="text-gray-500">Discount</span>
                  <span>$0.00</span>
                </div>

              </div>

              <div class="border-t my-5"></div>

              <div class="flex justify-between items-center text-[#6B4F3A]">
                <span class="font-semibold">Total</span>
                <span class="text-2xl font-bold">${{ subTotal.toFixed(2) }}</span>
              </div>

              <button class="w-full mt-6 bg-[#6B4F3A] text-white py-3 rounded-2xl hover:opacity-90 transition cursor-pointer">
                Pay Now
              </button>

            </div>

          </div>

        </div>

      </div>
    </main>

    <Footer />

  </div>
</template>

<style scoped>
.custom-scroll::-webkit-scrollbar {
  width: 6px;
}

.custom-scroll::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 10px;
}

.custom-scroll::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}
</style>
  