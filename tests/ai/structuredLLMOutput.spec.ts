import {test, expect} from '@playwright/test';

test('verify olama Structured Output', async ({ request }) => {
   

    test.setTimeout(120000);
    const url = 'http://localhost:11434/api/generate'; // it is running locally on port 11434, make sure the server is up and running before executing the test
    
    const requestBody={
        model: "llama3.2:3b",
        prompt: `Generate five API test scenarios for GET /posts/{id}
                in JSONPlaceholder.

                Return a JSON object containing a testCases array.
                Each test case must contain testId, scenario, method,
                endpoint and expectedStatus.

                Do not assume undocumented requirements.`,
        stream: false,
        format:"json"
                
                }


    const responseData= await request.post(url,{data: requestBody });

// This will parse the HTTP content as JSON and return a JavaScript object.
    const responseBody = await responseData.json();  


// JSON.parse -> Parses the AI-generated JSON string inside the response property into a JavaScript object.
    const generatedTestCases= JSON.parse(responseBody.response); 

    console.log("Generated Test Cases: ", generatedTestCases);
});

