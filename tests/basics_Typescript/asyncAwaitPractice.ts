

async function UM_multiply(UV_x: number,UV_y: number): Promise<number> {

    return UV_x * UV_y;
    
}

const UV_result =   UM_multiply(5, 10);
console.log("Result of multiplication:", UV_result); // with await o/p :50


//Exercise 2 — Extracting the actual value using await
async function UM_main():Promise<void>{

    const UV_result = await UM_multiply(5, 4);
    console.log("Result of multiplication:", UV_result);
    console.log("Type of Result:", typeof UV_result); // Check the type of the result
}

const UV_mainPromise = UM_main();
console.log("Type of UM_main Promise:", UV_mainPromise); // Check the type of the promise returned by UM_main