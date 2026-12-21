//Array of Objects
const UV_products=[
    {
        id:101,
        name:"Laptop", 
        price:50000,
        inStock:true

    },
    {
        id:102,
        name:"Mobile", 
        price:25000,
        inStock:false
    },{
        id:103,
        name:"Tablet", 
        price:15000,
        inStock:true
    }
]

//Print the entire array of objects
console.log(UV_products);

//Print the first product's name
console.log(UV_products[0].name);

//Print the second product's price
console.log(UV_products[1].price);

//Print the total number of products
console.log(UV_products.length);

//[ ] Update the Tablet price to 18000
UV_products[2].price = 18000;
console.log(UV_products[2].price);

//[ ] Add a fourth product using push()
UV_products.push({
    id:104,
    name:"Smartwatch",
    price:10000,
    inStock:true
});
console.log(UV_products);

//Print all product names using a for...of loop
for(const product of UV_products){
    console.log(product.name);
}

//Print only the products that are in stock using an if condition
for(const product of UV_products){
    if(product.inStock==true){
        console.log(product.name);
    }
}