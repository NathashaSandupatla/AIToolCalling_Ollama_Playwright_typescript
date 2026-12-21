const UV_responseBody= {
    status:200,
    data:{
        department: "Engineering",
        employees: [
            {
                id: 101,
                name: "John",
                skills: ["Java", "Selenium"]
            }, 
            {
                id: 102,
                name: "David",
                skills: ["TypeScript", "Playwright"]
            }
        ]              

    }
};

//HTTP status code
console.log("HTTP Status Code:", UV_responseBody.status);
console.log(UV_responseBody.status === 200);

//Department name
console.log("Department Name:", UV_responseBody.data.department);

//Total number of employees
console.log("Total Employees:", UV_responseBody.data.employees.length);

//First employee's name
console.log("First Employee Name:", UV_responseBody.data.employees[0].name);

//Second employee's ID
console.log("Second Employee ID:", UV_responseBody.data.employees[1].id);

//First employee's second skill
console.log("First Employee's Second Skill:", UV_responseBody.data.employees[0].skills[1]);

//Second employee's first skill
console.log("Second Employee's First Skill:", UV_responseBody.data.employees[1].skills[0]);

//Second employee's total number of skills
console.log("Second Employee's Total Skills:", UV_responseBody.data.employees[1].skills.length);

//Print all employee names using for...of
for(const employee of UV_responseBody.data.employees){
    console.log("Employee Name:", employee.name);
}