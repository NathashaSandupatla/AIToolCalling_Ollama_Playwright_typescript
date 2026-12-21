import { test,expect } from '@playwright/test';

test('verify GET API', async ({ request }) => {

    const response =await request.get('https://jsonplaceholder.typicode.com/posts/1');

    console.log(response.status());
/**
 * Extract and print id, userId and title.
Assert that id is 1.
Assert that userId is 1.
Validate that title and body are not empty.
Extract and validate response headers.
 */
    const responseBody=await response.json();
    console.log(responseBody);
    expect(response.status()).toBe(200);
    console.log(responseBody.id + "\n" + responseBody.userId+ "\n"  + responseBody.title);
    expect (responseBody.id).toBe(1);
    expect (responseBody.userId ).toBe(1);
    expect(responseBody.title).not.toBe('');
    expect(responseBody.body).not.toBe('');
    
    let contentTypeHeader = response.headers()['content-type'];
    console.log("Content-Type Header: " + contentTypeHeader);
    expect(contentTypeHeader).toContain('application/json;');


});