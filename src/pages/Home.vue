<script setup>
  import CategoryCard from '../components/category/CategoryCard.vue';
  import Features from '../components/common/Features.vue';
  import Footer from '../components/common/Footer.vue';
  import HeroBook from '../components/common/HeroBook.vue';
  import Navbar from '../components/common/Navbar.vue';
  import Bookcard from '../components/books/BookCard.vue';
  import NewsLetter from '../components/common/NewsLetter.vue';
</script>

<template>
  <div class="min-h-screen bg-[#FAF7F2] text-gray-800 flex flex-col">
    <!-- Header -->
    <Navbar />

    <main class="flex-1">
      <!-- Hero -->
      <HeroBook />

      <!-- Category -->
      <CategoryCard />

      <!-- Books -->
      <bookcard /> 

      <!-- Features -->
      <Features />

      <!-- NewsLetter -->
      <NewsLetter />
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>


