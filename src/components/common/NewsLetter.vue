<template>
    <!-- Newsletter Section -->
    <section class="max-w-7xl mx-auto px-4 py-10">
        <div class="bg-white rounded-3xl shadow-sm p-4 md:p-12 text-center">

            <h2 class="text-3xl md:text-4xl font-bold text-[#6B4F3A]">
                Newsletter
            </h2>

            <p class="mt-3 text-gray-600 text-lg">
                Get updates on new books
            </p>

            <form class="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            
                <input
                    type="email"
                    placeholder="Enter your email"
                    class="w-full sm:w-96 px-5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#6B4F3A]"
                />

                <button
                    type="submit"
                    class="px-6 py-3 rounded-xl bg-[#6B4F3A] text-white font-semibold hover:opacity-90 transition"
                >
                    Subscribe
                </button>

            </form>

        </div>
    </section>
</template>