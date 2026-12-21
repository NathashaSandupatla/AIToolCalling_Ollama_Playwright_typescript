import {test, expect} from '@playwright/test';

test('verify olama Integeration', async ({ request }) => {

    const url = 'http://localhost:11434/api/generate'; // it is running locally on port 11434, make sure the server is up and running before executing the test
    const requestBody = {
    model: "llama3.2:3b",
    prompt: "Generate five API test scenarios",
    stream: false};
    const responseData= await request.post(url,{data: requestBody });
    const responseBody = await responseData.json();
    console.log( responseBody.response);

    //LLM TECHNICAL ASSERTIONS
    expect(responseData.status()).toBe(200);  //HTTP status code validation
    expect(responseBody.model).toBe("llama3.2:3b"); //Model name validation
    expect(responseBody.done).toBe(true);           //Completion status validation
    expect(typeof responseBody.response).toBe("string");    //Response type validation
    expect(responseBody.response.trim().length).toBeGreaterThan(0);     //Response content validation
    expect(responseBody.total_duration).toBeGreaterThan(0);  //Total duration validation

    //LLM PERFORMANCE METRICS ASSERTIONS
    expect(responseBody.total_duration).toBeLessThan(5000);  //Total duration should be less than 5 seconds
    expect(responseBody.response.length).toBeLessThan(1000); //Response length should be less than 1000 characters  
    console.log(responseBody.eval_count); //Evaluation count should be less than 10

    const totalTime = responseBody.total_duration / 1_000_000_000;
    expect(totalTime).toBeLessThan(5);
    


    });
