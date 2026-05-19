import { defineStore } from "pinia";

export const useCartStore = defineStore('carts', {
    // state define to store data items in carts
    state: () => ({
        items: []
    }),

    // action
    actions: {
        
        addToCart(book) {
            
            // this. mean the carts 
            const existing = this.items.find(
                item => item.id === book.id
            )

            if (existing) {

                existing.qty++
                existing.subTotal = Number(
                    (existing.qty * existing.price).toFixed(2)
                )

            } else {

                this.items.push({
                    id: book.id,
                    image: book.image,
                    name: book.name,
                    price: book.price,
                    qty: 1,
                    subTotal: book.price * 1
                })

            }

            this.saveCart();
        },

        saveCart() {
            localStorage.setItem(
                'carts',
                JSON.stringify(this.items)
            )
        },

        loadCart() {
            const data = localStorage.getItem('carts');

            if (data) {
                this.items = JSON.parse(data);
            }
        }
    }
})