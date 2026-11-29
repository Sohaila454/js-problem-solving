// 1
/* var name=window.prompt("Enter your name");
var age=+(window.prompt("Enter oyur age"));
var yearOfBirth=2026-age;
console.log(`Hello ${name}! you are ${age} years old and you were born around ${yearOfBirth}`);
 */

//2

/* var amount = Number(window.prompt("Enter the amount you have?"));
console.log(
  `${amount} EGP = $${(amount / 47.22).toFixed(2)} USD, €${(amount / 54.35).toFixed(2)} EUR, £${(amount / 61.95).toFixed(2)} GBP`,
); */

//3

/* var num=Number(window.prompt("Enter the number"));
if(num%2==0)
console.log(`${num} is an even number`)
else
  console.log(`${num} is an odd number`); */

//4

/* var hour=Number(window.prompt("Enter the hour between 0 and 23 ?"));
if(hour>=0&&hour<=11)
  console.log("Good morning!");
else if(hour>=12 && hour<=17)
  console.log("Good afternoon!");
else if(hour>=18&&hour<=23)
  console.log("Good evening!");
else
  console.log("Please,enter the number between 0 and 23");
   */

//5

/* var sub1=Number(window.prompt("Enter the number"));
var sub2=Number(window.prompt("Enter the number"));
var sub3=Number(window.prompt("Enter the number"));

var average=((sub1+sub2+sub3)/3).toFixed(2);
if(average>=50)
  console.log(`Average: ${average}, Status: Pass`);
else
  console.log(`Average: ${average}, Status: Fail`);
 */

//6
/* var num1=Number(window.prompt("Enter the first number"))
var num2=Number(window.prompt("Enter the second number"))
var operator=window.prompt("Enter the operator");
switch(operator){
  case '+':
    console.log(`${num1} + ${num2} = ${num1+num2}`);
    break;
    case '-':
    console.log(`${num1} - ${num2} = ${num1-num2}`);
    break;
    case '*':
    console.log(`${num1} * ${num2} = ${num1*num2}`);
    break;
    case '/':
      if(num2==0)
     console.log("connot divide by zero"); 
    else
          console.log(`${num1} / ${num2} = ${num1/num2}`);
        break;
}
 */

//7

/* var num=Number(window.prompt("Enter the number"));
for(var i=1;i<=10;i++){
  console.log(`${num} x ${i} = ${num*i}`);
} */

//8
/* for(var i=2;i<=10;i++){
  if(i%2==0)
    console.log(i);   
} */

//9
/* var res=5;
for(var i=1;i<=4;i++){
res*=i;
}
console.log(res) */

//10
/* var n=0;
  while(n*n<=50){
  n++;
  }
  console.log(n) */

//11

/* var num1=Number(window.prompt("enter the number"))
var num2=Number(window.prompt("enter the number"))

num1=(num1+num2)//15
num2=num1-num2 //5
num1-=num2;//10
console.log(`After Swapping: num1=${num1}, num2=${num2}`)
 */

//12
/* var age=Number(window.prompt("enter the age"))
var hasTicket=window.prompt("wnter the ticket status")
if(age>=18 ||hasTicket=='yes')
  console.log("Access granted: true");
else
  console.log("Access granted: false");
  
   */

//13

/* var num1=Number(window.prompt("enter the number1"))
var num2=Number(window.prompt("enter the number2"))
var num3=Number(window.prompt("enter the number3"))

if(num1>=num2&&num1>=num3)
  console.log(`Largest number is: ${num1}`)
else if(num2>num1&&num2>num3)
  console.log(`Largest number is: ${num2}`)
else
  console.log(`Largest number is: ${num3}`) */

//14

/* var hours=Number(window.prompt("enter the hours worked"))
var rate=Number(window.prompt("enter the hourly rate"))
var regular=0;
var overTime=0;
var total=0;
if(hours>40){
  overTime=(hours-40)*(rate*1.5);
  regular=40*rate;
total=overTime+regular;
console.log(`"Regular: $${regular} ,Overtime: $${overTime}, Total: $${total}`)
}
else{
  regular=hours*rate;
  total=regular;
console.log(`"Regular: $${regular} ,Overtime: $${overTime}, Total: $${total}`)
} */

//15
/* var weight =Number(window.prompt("Enter the weight"))
var height=Number(window.prompt("Enter the height"))
var BMI=(weight/(height*height)).toFixed(2);
if(BMI<18.5)
  console.log(`BMI: ${BMI} - Underweight`);
else if(BMI>=18.5 && BMI<=24.9)
  console.log(`BMI: ${BMI} - Normal weight`)
else if(BMI>=25&&BMI<=29.9)
   console.log(`BMI: ${BMI} - Overweight`)
  else
  console.log(`BMI: ${BMI} - Obese`) */

//16
/* var amount=Number(window.prompt("Enter the amount?"))
var tax=0,discount=0,final=0;

if(amount>100){
  tax=amount*0.1;
  discount=tax*0.5;
  final=amount+discount;
  console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`);
}
else{
 tax=amount*0.1;
  final=amount+tax;
  console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`);
} */

//17
/* var operation=window.prompt("enter the number of operation");
var amount;
  var currentBalance;
switch(operation){
  case "1":
     currentBalance=Number(window.prompt("Enter the currentBalance"));
    console.log(`Your balance is: $${currentBalance}`);
    break;
    case "2":
amount=Number(window.prompt("Enter the amount"));
currentBalance=Number(window.prompt("Enter the currentBalance"));
      console.log(`Withdrew $${amount}. New balance: $${currentBalance-amount}`);
      break;
      case "3":
        amount=Number(window.prompt("Enter the amount"));
currentBalance=Number(window.prompt("Enter the currentBalance"));
      console.log(`"Deposited $${amount}. New balance: $${currentBalance+amount}`);
      break;
    
} */

//18
/* var res="";
 for(var i=1;i<=100;i++){
  if(i%3==0&&i%5!=0)
    res+="Fizz "
  else if(i%3!=0&&i%5==0)
    res+="Buzz ";
  else if(i%3==0&&i%5==0)
  res+="FizzBuzz ";
  else
    res+=i+" ";
} 
console.log(res);  */

//19
/* var num=Number(window.prompt("enter the number"));
var res="";
for(var i=0;i<num;i++){//i  j 
  for(var j=0;j<=i;j++){//0 1
    res+="*"            //1 2        
                        //2 3
  }                     //3 4
  res+="\n"              //4 5
}
console.log(res) */

//20
var sum = 0;
var x = 0;
var num = window.prompt("Enter the number");
lenght = num.length;
num = Number(num);
for (var i = 0; i < lenght; i++) {
  x = num % 10;
  sum += x;
  num = parseInt(num / 10);
}
console.log(`Sum of digits: ${sum}`);

