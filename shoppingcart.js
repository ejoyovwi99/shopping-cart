class ShoppingCart {
    constructor() {
        this.items = [];
        this.total = 0;
    }
    // Add item to the cart
    addItem(id, name, price, quantity) {
        const existingItem = this.items.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({ id, name, price, quantity });
        }
        this.calculateTotal();
        return this.items;
    }
   // removeitem from cart
    removeItem(id, quantity=1) {
        const itemIndex = this.items.findIndex(item => item.id === id);
        if (itemIndex !== -1) {
            if (this.items[itemIndex].quantity <= 1) {
                this.items.splice(itemIndex, 1);
            } else {
                this.items[itemIndex].quantity -= quantity;}
                this.calculateTotal();
            }
            return this.items;
        }
        // update item quantity
        updateItemQuantity(id, newQuantity) {
            const item = this.items.find(item => item.id === id);
            if (item) {
                if (newQuantity <= 0) {
                    this.removeItem(id);
                } else {
                    item.quantity = newQuantity;
        
                this.calculateTotal();
                }
            }
            return this.items;
        }
    // calculate total price
    calculateTotal() {
        this.total = this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        return this.total;
    }
    // get cart items
    getItems() {
        return this.items;
    }
    // clear cart
    clearCart() {
        this.items = [];
        this.total = 0;
        return this.items;
    }
// ...existing code...

    // get cart summary
    getCartSummary() {
        return {
            items: this.items,
            total: this.total,
            itemCount: this.items.reduce((count, item) => count + item.quantity, 0)
        };
    }
}
// example usage:
const cart = new ShoppingCart();
cart.addItem(1, 'Apple', 300, 3);
cart.addItem(2, 'Banana', 500, 5);
cart.addItem(3, 'bread', 1000, 2); // 
console.log(cart.getItems());
console.log('Total:', cart.calculateTotal());
console.log('Cart Summary:', cart.getCartSummary());
cart.updateItemQuantity(1, 10);
console.log("i decided to get more apples",cart.getItems());
cart.removeItem(3,2);
console.log("i decided to remove bread:",cart.getCartSummary());
// this will clear our shopping cart
cart.clearCart();
console.log("shopping cart reset:",cart.getCartSummary());

