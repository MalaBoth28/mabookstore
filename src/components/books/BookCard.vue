<script setup>
import {
  Star,
  ShoppingCart
} from 'lucide-vue-next'

import { ref } from 'vue';
import BookDetail from './BookDetail.vue';
import dataBooks from '../../stores/books.js'
import { useCartStore } from '../../stores/cart'

const books = dataBooks.books;

const showModal = ref(false);
const selectedBook = ref(null);

const openModal = (book) => {
  selectedBook.value = book.id;
  showModal.value = true;
}

const cart = useCartStore();

const addToCart = (data) => {
  cart.addToCart(data);
}

</script>

<template>

  <!-- Book Cards Section -->
  <section class="max-w-7xl mx-auto px-4 py-10">
    <div class="flex items-center justify-between mb-8">
      <h2 class="text-3xl font-bold text-[#6B4F3A]">Popular Books</h2>
      <button
        class="px-5 py-2 rounded-xl cursor-pointer border border-[#6B4F3A] text-[#6B4F3A] font-semibold hover:bg-[#6B4F3A] hover:text-white transition"
      >
        View All
      </button>
    </div>

    <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
      <div
        v-for="book in books"
        :key="book.title"
        class="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition cursor-pointer"
        @click="openModal(book)"
      >
        <img
          :src="book.image"
          :alt="book.title"
          class="h-60 w-full object-cover"
        />

        <div class="p-5">
          <div class="flex items-center gap-1 mb-2 text-[#D9A441]">
            <Star class="w-4 h-4 fill-current" />
            <Star class="w-4 h-4 fill-current" />
            <Star class="w-4 h-4 fill-current" />
            <Star class="w-4 h-4 fill-current" />
            <Star class="w-4 h-4 fill-current" />
          </div>

          <h3 class="font-bold text-lg text-gray-800">
            {{ book.title }}
          </h3>

          <div class="mt-4 flex items-center justify-between">
            <span class="text-[#6B4F3A] font-bold text-lg">
              ${{ book.price }}
            </span>

            <button
              class="p-2 cursor-pointer rounded-xl bg-[#6B4F3A] text-white hover:opacity-90"
              @click.stop="addToCart(book)"
            >
              <ShoppingCart class="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Best Sellers Section -->
  <section class="max-w-7xl mx-auto px-4 py-10">
    <div class="flex items-center justify-between mb-8">
      <h2 class="text-3xl font-bold text-[#6B4F3A]">
        Best Sellers
      </h2>

      <button class="text-sm cursor-pointer font-semibold text-[#6B4F3A] border border-[#6B4F3A] px-4 py-2 rounded-xl hover:bg-[#6B4F3A] hover:text-white transition">
        View All
      </button>
    </div>

    <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
      
      <div
        v-for="book in books"
        :key="book.title"
        class="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition"
      >
        <img
          :src="book.image"
          class="h-56 w-full object-cover"
          :alt="book.title"
        />

        <div class="p-5">
          <h3 class="font-bold text-lg text-gray-800">
            {{ book.title }}
          </h3>

          <p class="text-sm text-gray-500 mt-1">
            Best Seller
          </p>

          <div class="mt-4 flex items-center justify-between">
            <span class="text-[#6B4F3A] font-bold text-lg">
              {{ book.price }}
            </span>

            <button class="bg-[#6B4F3A] cursor-pointer text-white p-2 rounded-xl hover:opacity-90">
              Add
            </button>
          </div>
        </div>
      </div>

    </div>
  </section>

  <!-- New Arrivals Section -->
  <section class="max-w-7xl mx-auto px-4 py-10">

    <div class="flex items-center justify-between mb-8">
      <h2 class="text-3xl font-bold text-[#6B4F3A]">
        New Arrivals
      </h2>

      <button class="text-sm font-semibold text-[#6B4F3A] border border-[#6B4F3A] px-4 py-2 rounded-xl hover:bg-[#6B4F3A] hover:text-white transition">
        View All
      </button>
    </div>

    <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

      <div
        v-for="book in books"
        :key="book.title"
        class="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition"
      >
        <img
          :src="book.image"
          class="h-56 w-full object-cover"
          :alt="book.title"
        />

        <div class="p-5">
          <h3 class="font-bold text-lg text-gray-800">
            {{ book.title }}
          </h3>

          <p class="text-sm text-gray-500 mt-1">
            New Arrival
          </p>

          <div class="mt-4 flex items-center justify-between">
            <span class="text-[#6B4F3A] font-bold text-lg">
              {{ book.price }}
            </span>

            <button class="bg-[#6B4F3A] text-white px-3 py-2 rounded-xl hover:opacity-90">
              Add
            </button>
          </div>
        </div>

      </div>

    </div>
  </section>

  <BookDetail 
    v-if="showModal"
    :book-id="selectedBook"
    @close="showModal = false"
  />

</template>