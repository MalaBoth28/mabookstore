<script setup>
import {
  BookOpen,
  GraduationCap,
  Heart,
  Sparkles,
} from 'lucide-vue-next'

const categories = [
  { name: 'Fiction', icon: BookOpen },
  { name: 'Education', icon: GraduationCap },
  { name: 'Romance', icon: Heart },
  { name: 'New Arrival', icon: Sparkles }
]
</script>

<template>
    <section class="max-w-7xl mx-auto px-4 py-10">
        <div class="flex items-center justify-between mb-8">
            <h2 class="text-3xl font-bold text-[#6B4F3A]">Browse Categories</h2>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-5">
            <div
                v-for="category in categories"
                :key="category.name"
                class="bg-white rounded-2xl shadow-sm p-6 text-center hover:shadow-lg transition cursor-pointer"
            >
                <component
                :is="category.icon"
                class="w-8 h-8 mx-auto text-[#D9A441] mb-3"
                />
                <p class="font-semibold text-gray-700">{{ category.name }}</p>
            </div>
        </div>
    </section>
</template>