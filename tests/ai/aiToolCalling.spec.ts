//SYNTAX for TOOL CALLING


const tools=[

    {
        type:"function",
        function:{
            name:"getPost",
            description:"Retrieve a post from JSONPlaceholder using its ID",
            parameters:{
                type:"object",
                properties:{
                    id:{
                        type: "integer",
                        description: "The ID of the post"
                        }
                     },

                required:["id"]
    }
        }
    }
];