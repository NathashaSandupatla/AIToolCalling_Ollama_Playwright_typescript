/// <reference types="node" />
import { test, expect, APIRequestContext } from '@playwright/test';
import * as process from 'node:process';

// Phase 1 — Reusable API function

async function UM_getPost(
    request: APIRequestContext,
    UV_url: string,
    UV_id: number
): Promise<{ status: number, body: any }> {

    const UV_response = await request.get(`${UV_url}/${UV_id}`);
    const UV_responseBody = await UV_response.json();

    return {
        status: UV_response.status(),
        body: UV_responseBody
    };
}

const UV_url = "https://jsonplaceholder.typicode.com/posts";


// Independent API validation

test('Verify GET Post', async ({ request }) => {

    const UV_id = 5;
    const UV_result = await UM_getPost(request, UV_url, UV_id);

    // console.log(UV_result);

    expect(UV_result.status).toBe(200);
    expect(UV_result.body.id).toBe(5);
    expect(UV_result.body.userId).toBe(1);
    expect(UV_result.body.title.trim().length).toBeGreaterThan(0);
    expect(UV_result.body.body.trim().length).toBeGreaterThan(0);

});


// Phase 2.1 — Define the tool schema

const UV_toolList = [
    {
        type: "function",
        function: {
            name: "UM_getPost",
            description: "Retrieve a post using its ID",
            parameters: {
                type: "object",
                properties: {
                    id: {
                        type: "integer",
                        description: "ID of the post"
                    }
                },
                required: ["id"]
            }
        }
    }
];


// Phase 2.2 — Construct the LLM request body
//const UV_prompt="Please retrieve the post with ID 5.";
const UV_prompt = process.env.USER_PROMPT;

const UV_requestBody = {
    model: "llama3.2:3b",
    messages: [
        {
            role: "system",
            content: "You are a helpful assistant that calls the UM_getPost tool to retrieve posts."
        },
        {
            role: "user",
            content: UV_prompt
        }
    ],
    tools: UV_toolList,
    stream: false
};

const UV_ollamaUrl = "http://localhost:11434/api/chat";


test('Verify AI Tool Calling', async ({ request }) => {

    test.setTimeout(120000);

    console.log("\nSTEP 1: USER PROMPT");
    console.log(UV_requestBody.messages[1].content);


    // Execute the first LLM request

    const UV_LLMresponse = await request.post(UV_ollamaUrl, {
        data: UV_requestBody,
        timeout: 50000
    });

    // console.log("UV_LLMresponse:", UV_LLMresponse);

    expect(UV_LLMresponse.status()).toBe(200);

    const UV_LLMresponse_json = await UV_LLMresponse.json();

    // console.log("JSON FORMAT", UV_LLMresponse_json);


    // Phase 3.1 — Extract and validate tool calls

    const UV_LLMtoolCalls = UV_LLMresponse_json.message.tool_calls;

    expect(Array.isArray(UV_LLMtoolCalls)).toBe(true);
    expect(UV_LLMtoolCalls.length).toBeGreaterThan(0);

    console.log("\nSTEP 2: LLM REQUESTED TOOL CALL");
    console.log(JSON.stringify(UV_LLMtoolCalls, null, 2));

    // console.log("LLM arguments:", UV_LLMtoolCalls[0].function.arguments);


    const UV_functionName = UV_LLMtoolCalls[0].function.name;

    // console.log(typeof UV_functionName);
    // console.log("UV_functionName:", UV_functionName);

    expect(UV_functionName).toBe("UM_getPost");


    const UV_postId = UV_LLMtoolCalls[0].function.arguments.id;

    // console.log("UV_postId:", UV_postId);

    expect(typeof UV_postId).toBe('number');
    expect(UV_postId).toBe(5);


    // Phase 3.2 — Execute the actual tool

    console.log("\nSTEP 3: APPLICATION EXECUTES THE TOOL");
    console.log(`Executing GET ${UV_url}/${UV_postId}`);

    const UV_actualToolExecution = await UM_getPost(
        request,
        UV_url,
        UV_postId
    );

    expect(UV_actualToolExecution.status).toBe(200);
    expect(UV_actualToolExecution.body.id).toBe(UV_postId);

    console.log("\nSTEP 4: ACTUAL API RESPONSE");
    console.log(JSON.stringify(UV_actualToolExecution, null, 2));


    // Phase 4.1 — Construct the follow-up request

    const UV_followUpRequestBody = {
        model: UV_requestBody.model,

        messages: [
            ...UV_requestBody.messages,

            UV_LLMresponse_json.message,

            {
                role: "tool",
                tool_name: UV_functionName,
                content: JSON.stringify(UV_actualToolExecution.body)
            }
        ],

        stream: false
    };

    // console.log("Follow-up Request Body:",
    //     JSON.stringify(UV_followUpRequestBody, null, 2));


    // Phase 4.2 — Send the tool result back to the LLM

    console.log("\nSTEP 5: RETURNING ACTUAL API DATA TO LLM");

    const UV_finalLLMResponse = await request.post(UV_ollamaUrl, {
        data: UV_followUpRequestBody,
        timeout: 50000
    });


    // Phase 4.3 — Extract and validate the final response

    expect(UV_finalLLMResponse.status()).toBe(200);

    const UV_finalResponseBody = await UV_finalLLMResponse.json();

    // console.log(UV_finalResponseBody);

    const UV_finalAnswer = UV_finalResponseBody.message.content;

    expect(typeof UV_finalAnswer).toBe("string");
    expect(UV_finalAnswer.trim().length).toBeGreaterThan(0);

    console.log("\nSTEP 6: FINAL AI GENERATED ANSWER");
    console.log(UV_finalAnswer);

});