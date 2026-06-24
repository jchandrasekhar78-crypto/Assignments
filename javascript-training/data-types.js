//Data types in JavaScript are divided intp two major categories.

//1. Primitive Data types( Immutable Data types) (meaning the Original value wont change if we just perform some operations on top of that.)
//2. Non-Primitive Data types( Mutable Data types) (meaning the Original value will change if we just perform some operations on top of that.)

//Immutable

let a = 10;
a+10;
console.log(a);


//Mutable

//let empData = { "name" : "Bharath" , "empId" : 1234 }
//empData.age = 35;
//console.log(empData);



/*****************************************/
/*******Primitive Data Types**************/
/*****************************************/

//number
//string
//boolean
//undefined
//null
//symbol

// number => The data type that can store numbers with decimals or without decimals, without any quotation.
let num1 = 10;
let num2 = 10.5;
console.log(typeof num1);
console.log(typeof num2);

//String => The data type that can store text, characters , words , sentences ,etc. It is always enclosed within single or double quotes or backtics.
let empName = "Bharath Reddy";
let empRole = ' "Senior" SDET ';
console.log(typeof empName);
console.log(typeof empRole);


let empDetail = 'emp name is ' +empName+ ' and emp role is ' +empRole;
let empInfo = `emp name is ${empName} emp role is ${empRole}`;
console.log(empDetail);
console.log(empInfo);


let x = 10;
let y = "10";
let z = 10;
console.log(x+y);  //concatenation operation
console.log(x+z);  //arithmetic operation


//Boolean => Boolean data type will be used to store the result of a condition in the form of true or false.
let isRaining = true;
let isSunny = false;
console.log(typeof isRaining);
console.log(typeof isSunny);

//Undefined =>  Undefined represents a variable that has been declared but not assigned any value;
let age;
console.log(age);

//null => null represents a variable that has been declared and assigned a null value or empty value;
let salary = 100000;
console.log(salary);
salary = null;
console.log(salary);


//Symbol

/*****************************************/
/*******Non-Primitive Data Types**********/
/*****************************************/

//Object => Object data types represents a collection of key - value pairs with in the curly braces.

//let empName = "Bharath";
//let empId = 1234;
//let visaStatus = true;


let empData = {
    "empName" : "Bharath", 
    "empId" : 1234 , 
    "visaStatus" : true ,
    "address" : {
        "city" : "Hyderabad" ,
        "state" : "Telangana"
    }
}


//Access the data from the objects.
console.log(empData.empId);
console.log(empData.address.city);

console.log(empData["empId"]);   //objectName["keyName"] = value
console.log(empData["address"]["city"]);  //objectName["keyName"]["keyName"] = value


let key = "empName";
console.log(empData[key]);  //Bharath
console.log(empData.key);   //Undefined


//Array => Array is nothing but a list of values in JavaScript.
let fruits = ["Apple", "Banana", "Mango", "Grapes"];
console.log(fruits.length);
console.log(fruits[2]);
let prices = [100 ,200 ,300, 400];
console.log(prices.length);
console.log(prices[2]);
let fruitsAndPrices = ["Apple", 100, "Banana", 200, "Mango", 300, "Grapes", 400];
console.log(fruitsAndPrices.length);
console.log(fruitsAndPrices[2]);



//function => Function is a data type that represents a block of code or collection of statements written together to complete a specific task.

function loginIntoApplication(BrowserName, Username,Password ){
    console.log(`Launch the ${BrowserName} Browser`);
    console.log("Enter the URL: https://www.icici.com/");
    console.log(`Enter the username as ${Username} and password as ${Password}`);
    console.log("Click on the login button");

}

function getAccountBalance(){
    console.log("Navigate to the account balance page");
    let accountBalance = 100000;
    return accountBalance;
}


//Set => Set is data type that represents a collection of unique values of any data type.
let empIds = new Set();
empIds.add(1234);
empIds.add(1235);
empIds.add(1234);
empIds.add(1237);
empIds.add(1238);

console.log(empIds.size);
console.log(empIds);


//Map => Map is data type that represents a collection of key-value pairs where the keys can be of any data type.

let empDetails = new Map();     //duplicate keys are not allowed in the map.
empDetails.set("empId", 1234);
empDetails.set("visaStatus", true);
empDetails.set("address", "Hyderabad");
empDetails.set("empId", 1235);

console.log(empDetails.size);
console.log(empDetails.get("empId"));
console.log(empDetails);


//Date => Date is a data type that represents a specific point in time, including the date and time information.
let currentDate = new Date();


//get current year, month, date, hours, minutes, seconds, day
console.log(currentDate.getFullYear()); //2026
console.log(currentDate.getMonth());    //0-11(0=January, 1=February, 2=March, 3=April, 4=May, 5=June, 6=July, 7=August, 8=September, 9=October, 10=November, 11=December)
console.log(currentDate.getDate());     //24
console.log(currentDate.getHours());    //18
console.log(currentDate.getMinutes());  //46
console.log(currentDate.getSeconds());  //10
console.log(currentDate.getDay());      //0-6(0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday)
