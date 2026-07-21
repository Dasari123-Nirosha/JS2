//Task 1-Employee profile//

let EmployeeName="Nirosha";
let EmployeeID="EMP1000";
let Department="Frontend Developer";
let Salary="30000";
let Ispermanent="true";

console.log("EmployeeName:" ,EmployeeName);
console.log("EmployeeID:" ,EmployeeID);
console.log("Department:" ,Department);
console.log("Salary:" ,Salary);
console.log("Ispermanent:" ,Ispermanent);

//Task 2-Student Details//

let
    Student={
    Name:"Nisha",
    Age:"25",
    Course:"B.Sc",
    College:"PVKK Degree College",
    PassedStatus:"true"
}
   console.log(Student.Name);
   console.log(Student.Course);
   console.log(Student.PassedStatus);

//Task 3-Shopping Cart//

let Products=["Milk","Rice","Oil","Sugar","Soap"];

console.log(Products[0]);
console.log(Products[2]);
console.log(Products[4]);
console.log(Products);

//Task 4-Company Employee Database//

let Employee={
    Name:"Hrudvik",
    Designation:"FromtendDeveloper",
    Salary:"25000",
    Skills:["HTML","CSS","JAVA SCRIPT",]
} ;
console.log("EmployeeName:" ,Employee.Name);
console.log("EmployeeDesignation:" ,Employee.Designation);
console.log(Employee.Skills[1]);

//Task 5-Salary Calculation//

let BasicSalary=25000;
let Bonus=5000;
let ExpectedSalary=BasicSalary+Bonus;

console.log("ExpectedSalary:" ,ExpectedSalary);

//Task 6-GST Calculator//

let ProductPrice=4500;
let GST=18;

let GSTAmount=(ProductPrice*GST)/100;
let FinalAmount=ProductPrice+GSTAmount;

console.log("GST Amount:" ,GSTAmount);
 console.log("Final Amount:" ,FinalAmount);

//Task 7-Even or Odd//

25 ?console.log("Odd number"):console.log("Even number");

//Task 8-Login System//

 let username="admin";
 let password="12345";

 let result =(username==="admin" && password==="12345"
 ?"Login Success"
 :"Invalid credentials");

 console.log(result);

//Task 9-Voting Eligibility//

Age=22?console.log("Eligible for Vote"):console.log("Not Eligible for vote");

//Task 10-EMI Eligibility//

let salary=40000;
let Experience=3;
 
console.log(salary >30000 && Experience >=2
?" Eligible"
:"Not Eligible");

//Tasl 11-Product Discount//

let Price="5000";
let Discount="10";

let Discountamount=(Price*Discount)/100;
let finalprice=Price-Discountamount;

console.log("Discount Amount:" ,Discountamount);
console.log("final price:" ,finalprice);

//Task 12-User Registration//

let Name="Nirosha";
let Email="dnirosha0505@gmail.com";
let Phone="8008515277";
let City="Anantapur";

console.log("Name:" ,Name);
console.log("Email:" ,Email);
console.log("Phone:" ,Phone);
console.log("City:" ,City);

//Task 13-Social Media Profile//

let profile= {
    Name:"Nisha",
    Followers:"250",
    Following:"150",
    posts:"0",
    verified:"true",
}
console.log("Name:" ,profile.Name);
console.log("Followers:" ,profile.Followers);
console.log("verified:" ,profile.verified);

//Task 14-Restaurant Menu//
 
let Restaurant=["Idly","Dosa","Poori","Meals","Parotta"];

console.log(Restaurant[1]);
console.log(Restaurant[3]);
console.log(Restaurant[4]);

//Task 15-  Banking System//

let Accountbalance="25000";
let withdraw="8000";

let Remainingbalance=(Accountbalance-withdraw);

console.log("Remainingbalance:" ,Remainingbalance);

//Task 16-Mobile Store//
  let MobilePrice="25000";
  let Exchange="5000";
  let Coupon="2000";
  let finalamount=(MobilePrice-Exchange-Coupon);

    console.log("finalamount:" ,finalamount);

//Task 17-Employee Promotion//

let EmployeeExperience=5;
let performance=true;

console.log(
(EmployeeExperience>=5 && performance==true)
? "promotion Approved"
: "promotion pending");

//Task 18-Movie Ticket//

let TicketPrice="180";
let people="5";

let TotalAmount=(TicketPrice*5);

console.log("TotalAmount:" ,TotalAmount);

//Task 19-Weather App//

Temperature=38 ?console.log("HotDay"):console.log("NormalDay");

//Task 20-Mini HR Management(Real-Time)//

let employee ={
    EmpCode:"EMP1001",
    Name:"Nisha",
    Department:"Frontend",
    Designation:"Associate Software Engineer",
    Salary:"2800",
    Skills:["HTML","CSS","JavaScript","React"],
    Permanent:true,
}
  console.log("employeeEmpCode:" ,employee.EmpCode);
  console.log("employeeName:" ,employee.Name);
  console.log("employeeDepartment:" ,employee.Department);
  console.log("employeeSalary:" ,employee.Salary);
  console.log("employeeSkills:" ,employee.Skills[employee.Skills.length-1]);
  console.log("employeePermanent:" ,employee.Permanent);




