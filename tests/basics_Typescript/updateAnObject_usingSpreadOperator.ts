const UV_product = {
    id: 101,
    name: "Laptop",
    price: 50000
};

const UV_updatedProduct={
    ...UV_product,
    price: 45000 ,// Updating the price property
    inStock: true
}

console.log("Original Product:", UV_product);
console.log("Updated Product:", UV_updatedProduct);
