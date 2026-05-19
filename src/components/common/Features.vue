<script setup>
    import {
        Truck,
        BookOpen,
        CreditCard,
        ShieldCheck
    } from 'lucide-vue-next'
</script>

<template>
    <section class="max-w-7xl mx-auto px-4 pb-10">
      <div class="flex items-center justify-between mb-8">
        <h2 class="text-3xl font-bold text-[#6B4F3A]">Why choose us?</h2>
        
      </div>

      <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div class="bg-white rounded-2xl p-5 shadow-md flex items-center gap-3">
          <Truck class="w-6 h-6 text-[#6B4F3A]" />
          <span class="font-semibold text-[#6B4F3A]">Fast Delivery</span>
        </div>
      
        <div class="bg-white rounded-2xl p-5 shadow-md flex items-center gap-3">
          <BookOpen class="w-6 h-6 text-[#6B4F3A]" />
          <span class="font-semibold text-[#6B4F3A]">Quality Books</span>
        </div>
      
        <div class="bg-white rounded-2xl p-5 shadow-md flex items-center gap-3">
          <CreditCard class="w-6 h-6 text-[#6B4F3A]" />
          <span class="font-semibold text-[#6B4F3A]">Secure Payment</span>
        </div>
      
        <div class="bg-white rounded-2xl p-5 shadow-md flex items-center gap-3">
          <ShieldCheck class="w-6 h-6 text-[#6B4F3A]" />
          <span class="font-semibold text-[#6B4F3A]">Trusted Store</span>
        </div>
      </div>
    </section>
</template>