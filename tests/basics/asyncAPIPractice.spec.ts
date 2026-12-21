    import {test, expect,APIRequestContext} from '@playwright/test';

    async function UM_getEmployee(request: APIRequestContext,UV_id: number):Promise<{status:number,body:any}>{
        //Promise<{status: number, body: any}>
        const UV_responseData = await request.get(`https://jsonplaceholder.typicode.com/users/${UV_id}`);
       const UV_body= await UV_responseData.json();

       return {
        status: UV_responseData.status(),
        body: UV_body,
        };
        
    }

    test('async API practice',async ({request}) =>{
        
        const response=await  UM_getEmployee(request, 1);

        // Step 5: Print the returned object
        console.log(response);

        // Step 6: Validate HTTP status is 200
        expect(response.status).toBe(200);
        // Step 7: Validate employee ID is 1
        expect(response.body.id).toBe(1);
        expect(response.body.name).toBe('Leanne Graham');
    });
