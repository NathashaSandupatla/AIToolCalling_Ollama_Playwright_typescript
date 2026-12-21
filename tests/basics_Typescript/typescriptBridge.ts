//Function with return type number
function addTwoNumber(x: number, y: number) :number {
const sum = x + y;
return sum;
};
const value=addTwoNumber(2,3);
console.log(value);

//Function with return type boolean

function UM_isSuccessStatus(UV_statusCode:number):boolean{
    
    if(UV_statusCode>=200 && UV_statusCode<=299){
        return true;
    } else {
        return false;
    }
}

const statusCode=UM_isSuccessStatus(200);
console.log(statusCode);

/*Function with return type as Object
*function UM_functionName(parameters): ReturnType {
*   // Implementation. 
*   }
*/

function UM_functionName(UV_id:number,UV_name:string): {id:number,name:string} {
  
    return {id:UV_id,name:UV_name};
}
const user=UM_functionName(101,"John");
console.log(user);


/*Function accepting Object as parameter
*function UM_functionWithObjectParameter(objectName:{para1:type,para2:type}):ReturnType{
*   // Implementation. 
*   }   
*/
function UM_functionWithObjectParameter(UV_employee:{id:number,name:string}):void{

    console.log('Employee ID:',UV_employee.id);
    console.log('Employee Name:',UV_employee.name);

}
const employee={id:101,name:"John"};
UM_functionWithObjectParameter(employee);