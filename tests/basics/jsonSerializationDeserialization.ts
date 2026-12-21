const UV_productList = [
    {
        id: 101,
        name: "Laptop",
        price: 45000,
        inStock: true
    }
];

const UV_productList_String = JSON.stringify(UV_productList); // Convert the product list to a JSON string
console.log("Serialized Product List:", UV_productList_String);
console.log("Type of Serialized Product List:", typeof UV_productList_String); // Check the type of the serialized string

const UV_parsedProduct = JSON.parse(UV_productList_String); // Convert the JSON string back to an object
console.log("Deserialized Product List:", UV_parsedProduct);
console.log("Type of Deserialized Product List:", typeof UV_parsedProduct); // Check the type of the deserialized object

//[ ] Extract and print the product name and price
const UV_productName = UV_parsedProduct[0].name;
const UV_productPrice = UV_parsedProduct[0].price;
console.log("Product Name:", UV_productName);
console.log("Product Price:", UV_productPrice);
