import { test, expect, APIRequestContext } from '@playwright/test';

/*
 This is the function which the LLM will be calling using the tool calling functionality.
 It will retrieve a post from JSONPlaceholder using its ID
*/
async function getPost(request: APIRequestContext, id: number) {
    const response = await request.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const responseBody = await response.json();
    return {
        status: response.status(),
        body: responseBody
    };
}


/*
Here we are testing the tool calling functionality of Ollama API.
We will define a tool, send a request to the API with the tool and validate the response.
*/
test('verify ollama tool calling', async ({ request }) => {

    test.setTimeout(60000); // Set timeout to 60 seconds
    const url = 'http://localhost:11434/api/chat';

    //STEP1: Define the tool:
    const toolList = [{
        type: "function",
        function: {
            name: "getPost",
            description: "Retrieve a post from JSONPlaceholder using its ID",
            parameters: {
                type: "object",
                properties: {
                    id: {
                        type: "integer",
                        description: "The ID of the post"
                    }
                },
                required: ["id"]
            }
        }
    }];

    //step 2: Prepare the request body
    const requestBody = {
        model: "llama3.2:3b",
        messages: [
            {
                role: "system",
                content: "You are a helpful assistant that calls the getPost tool to retrieve posts from JSONPlaceholder."
            },
            {
                role: "user",
                content: "Please retrieve the post with ID 1."
            }
        ],
        tools: toolList,
        stream: false
    };

    //step 3: Execute POST request
    const requestData = await request.post(url, {
        data: requestBody,
        timeout: 50000
    });
    expect(requestData.status()).toBe(200);
    const responseBody = await requestData.json();

    console.log("Step 1: Response Body:",responseBody);

    //Step 4: Extract the response message and tool calls
    const responseMessageContent = responseBody.message;
    console.log("Step 2: Response Content: ", responseMessageContent);

    const toolCalls = responseBody.message.tool_calls;
    console.log("Step 3: Tool Calls:", JSON.stringify(toolCalls, null, 2));

    // Step 5: Validate the tool call
    expect(Array.isArray(toolCalls)).toBe(true);
    expect(toolCalls.length).toBeGreaterThan(0);
    expect(toolCalls[0].function.name).toBe("getPost");

//Step 6:Extract the argument and execute the actual function
const postId=toolCalls[0].function.arguments.id;
expect(postId).toBe(1);

const post = await getPost(request, postId);
console.log("Actual API Result:", post);
expect(post.status).toBe(200);
expect(post.body.id).toBe(postId);


/*Step 7:
    const followUpData= await request.post(url,{
        data:{
            model: requestBody.model,
            messages: [
                {
                    role: "user",
                    content: responseMessageContent
                }
            ],
            stream: false
        }
    })

    console.log("Step 4: Follow Up Response:", await followUpData.json());
    */

});
