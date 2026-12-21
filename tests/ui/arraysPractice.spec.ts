import {test, expect} from '@playwright/test';

test ('TypeScript Array Practice',()=>{

    const products:string[] = [
        "Sauce Labs Backpack",
        "Sauce Labs Bike Light",
        "Sauce Labs Bolt T-Shirt",
        "Sauce Labs Fleece Jacket",
        "Sauce Labs Onesie"
    ];

    for(let i of products){
    
        console.log(i);
    }

    for(let i=0; i<products.length; i++){
    
        console.log(products[i]);
    }

    products.forEach((element)=>{
        console.log(element);
    });
   
    //Accessing Index of an array
    products.forEach((product,index)=>{

        console.log(index, product);
    }
    );
    //Print the total number of products
    console.log("Total number of products: " + products.length);


    products.forEach((elements,index)=>{
    
        if(elements=="Sauce Labs Onesie"){
            console.log("Product found at index: " + index);
        }
    });
        


});