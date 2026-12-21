import {test,expect} from '@playwright/test';

test ('Typescript Object Practice',() =>{

    const product={
        name: "Sauce Labs Backpack",
        price: 29.99,
        description: "A red backpack with the Sauce Labs logo",
        category: "Backpacks",
        inStock: true   
    }
    
    console.log("Product Name: " + product.name);
    console.log("Product Price: " + product.price);
    console.log("Product Description: " + product.description);
    console.log("Product Category: " + product.category);
    console.log("Product In Stock: " + product.inStock);
    });

    //defining object  using interface
    interface emp {
        username: string;
        study :   string;
        working: string;
    }

    var firstList: emp = {
        username:'nathasha',
        study:'BE',
        working:'yes'
    }

    console.log(firstList);


    /**
     * request.get()
     * headers
     * response.json()
     * expect()
     */