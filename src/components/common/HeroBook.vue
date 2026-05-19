<template>
    <section class="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-10 items-center">
        <div>
            <p class="text-sm uppercase tracking-widest text-[#D9A441] font-semibold">
                Welcome to our store
            </p>

            <h2 class="text-4xl md:text-5xl font-extrabold leading-tight mt-3">
                Discover Your Next
                <span class="text-[#6B4F3A]">Favorite Book</span>
            </h2>

            <p class="mt-5 text-gray-600 text-lg">
                Browse best sellers, new arrivals, and timeless classics for every reader.
            </p>

            <div class="mt-8 flex gap-4">
                <button class="px-6 py-3 cursor-pointer rounded-xl bg-[#6B4F3A] text-white font-semibold hover:opacity-90">
                    Shop Now
                </button>

                <button class="px-6 py-3 cursor-pointer rounded-xl border border-[#6B4F3A] text-[#6B4F3A] font-semibold">
                    Best Sellers
                </button>
            </div>
        </div>

        <!-- Updated Book Images -->
        <div class="bg-white rounded-3xl shadow-lg p-4 md:p-6">
            <div class="grid grid-cols-2 gap-4">
                
                <img
                    src="https://images.unsplash.com/photo-1544947950-fa07a98d237f"
                    alt="Book 1"
                    class="h-40 w-full object-cover rounded-2xl"
                />

                <img
                    src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
                    alt="Book 2"
                    class="h-40 w-full object-cover rounded-2xl"
                />

                <img
                    src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da"
                    alt="Book 3"
                    class="h-40 w-full object-cover rounded-2xl"
                />

                <img
                    src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d"
                    alt="Book 4"
                    class="h-40 w-full object-cover rounded-2xl"
                />

            </div>
        </div>
    </section>
</template>
