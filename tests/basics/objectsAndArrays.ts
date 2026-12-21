const product_object={
    id:101,
    name:"Laptop", 
    price:1000,
    category:"Electronics",
    inStock:true
}

//Print the entire object   
console.log(product_object);

//Print name using dot notation
console.log(product_object.name);

//Print price using bracket notation
console.log(product_object["price"]);

//Update the price to 50000
product_object.price=50000;
//Print the updated price
console.log(product_object.price);

//Update inStock to false
product_object.inStock=false;
//Print the updated inStock value
console.log(product_object.inStock);

//Print all keys using Object.keys()
console.log(Object.keys(product_object));

//Print all values using Object.values()
console.log(Object.values(product_object));

//Print all entries using Object.entries()
console.log(Object.entries(product_object));