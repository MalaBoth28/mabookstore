<script setup>
import { computed, ref } from 'vue'
import { useCartStore } from '../../stores/cart.js'
import dataBooks from '../../stores/books.js'

const props = defineProps({
  bookId: Number
})

const books = dataBooks.books;

const selectedBook = computed(() => {
  return books.find(book => book.id === props.bookId)
})

const book = {
  id: selectedBook.value.id,
  image: selectedBook.value.image,
  name: selectedBook.value.title,
  price: Number(selectedBook.value.price)
}

const emit = defineEmits(['close'])

const cart = useCartStore();

const addToCart = (book) => {  
  cart.addToCart(book)
  emit('close')
}

</script>

<template>

  <!-- Modal -->
  <div @click.self="$emit('close')"
    class="fixed inset-0 bg-black/50 flex items-end md:items-center justify-center z-50 md:px-4"
  >

    <div class="bg-white rounded-t-3xl md:rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">

      <!-- Close Button -->
      <button
        @click="$emit('close')"
        class="absolute top-4 right-4 md:top-4 md:right-4 text-gray-500 hover:text-red-600 text-3xl cursor-pointer z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/80 md:bg-transparent"
      >
        ×
      </button>

      <div class="grid md:grid-cols-2 gap-6 md:gap-8 p-6 md:p-8 pt-8 md:pt-8">

        <!-- Image -->
        <div>
          <img
            :src="selectedBook.image"
            :alt="selectedBook.title"
            class="w-full h-[300px] md:h-[450px] object-cover rounded-2xl"
          />
        </div>

        <!-- Detail -->
        <div>

          <p class="text-xs md:text-sm uppercase tracking-widest text-[#D9A441] font-semibold">
            {{ selectedBook.category }}
          </p>

          <h2 class="text-2xl md:text-4xl font-bold text-[#6B4F3A] mt-2">
            {{ selectedBook.title }}
          </h2>

          <p class="text-sm md:text-base text-gray-500 mt-2">
            by {{ selectedBook.author }}
          </p>

          <div class="mt-4 md:mt-5">
            <span class="text-2xl md:text-3xl font-bold text-[#6B4F3A]">
              ${{ selectedBook.price }}
            </span>
          </div>

          <!-- Info -->
          <div class="grid grid-cols-2 gap-3 md:gap-4 mt-5 md:mt-6">

            <div class="bg-[#FAF7F2] rounded-xl md:rounded-2xl p-3 md:p-4">
              <p class="text-xs md:text-sm text-gray-500">Language</p>
              <p class="text-sm md:text-base font-semibold mt-1">
                {{ selectedBook.language }}
              </p>
            </div>

            <div class="bg-[#FAF7F2] rounded-xl md:rounded-2xl p-3 md:p-4">
              <p class="text-xs md:text-sm text-gray-500">Pages</p>
              <p class="text-sm md:text-base font-semibold mt-1">
                {{ selectedBook.pages }}
              </p>
            </div>

          </div>

          <!-- Description -->
          <div class="mt-6 md:mt-8">
            <h3 class="text-lg md:text-xl font-bold text-[#6B4F3A] mb-2 md:mb-3">
              Description
            </h3>

            <p class="text-sm md:text-base text-gray-600 leading-6 md:leading-7">
              {{ selectedBook.description }}
            </p>
          </div>

          <!-- Buttons -->
          <div class="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 md:gap-4">

            <button
              @click.stop="addToCart(book)"
              class="w-full sm:flex-1 px-6 py-3 md:py-3 rounded-xl bg-[#6B4F3A] text-white font-semibold hover:opacity-90 flex justify-center items-center"
            >
              Add to Cart
            </button>

            <button
              class="w-full sm:flex-1 px-6 py-3 md:py-3 rounded-xl border border-[#6B4F3A] text-[#6B4F3A] font-semibold hover:bg-[#6B4F3A] hover:text-white flex justify-center items-center"
            >
              Buy Now
            </button>

          </div>

        </div>

      </div>

    </div>

  </div>

</template>