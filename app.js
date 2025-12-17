// let number = 3
// for (let i = 1; i <= 5; i++) {
//   console.log(number , i);
// }

// const num = 2;

// for(let i = 1; i <= 10; i++){
//     console.log(`${num} x ${i} = ${num*i}`);

// }
// for (let i = 0; i <=15; i++) {
//     console.log("hello loop", i);
    
// }

// for (let i = 1; i <= 10; i++) {
//     console.log("2 x" + i + "=" , 2* i);
// }
    

// for (let i = 1; i <= 10; i++) {
//     console.log("5 x "+ i +"=" , 5*i);
// }
    // hello my name is rafi ullah and i am 18 years old, and i live in quetta

    // let name = "rafi ullah";
    // let age = 18;
    // let city = "quetta";
    // let stadey = "BSCS";

    // console.log("hello my name is " + name + "and i am " +age + " years old, and i live in " + city + " i am studeying in " + stadey);
    

// let num = 6;

// for (let i = 1; i <= 10; i++) {
//     console.log(`${num} x ${i} = ${num * i}`);
// }
    
// for(let i = 1; i <= 1000; i++){
//     console.log(i);
// }

// let studens = ["rafi" , "salman" , "asim" , "umer" , "ali"];

// for (let i = 1; i <=5; i++) {
//     console.log(`studnes ${i}, ${studens [i]}`);
    
// }

//  assimenat starts from here


// Create an array of fruits like ["apple", "banana", "cherry"] and use a loop to log each fruit
// in the console.

// (1)
// let fruits = ["apple", "banana", "cherry"];

// for (let i = 1; i <= 5; i++) {
//     console.log(fruits , i);
    
// }

// (2)
// let color = ["red" , "blue" , "green"]
// let output =document.querySelector ("#output");

// for (let i = 0; i < color.length; i++) {
//     output .innerHTML += `${color [i]} <br>`;
// }

// let color = ["green" , "blue" , "red"];
//  let output = document.querySelector ("#output");

//  for (let i = 1; i <= color.length; i++) {
//     output.innerHTML += `${color [i]} <br>`;
//  }  

// (3)

// for (let i = 1; i <= 10; i++) {
//     console.log(i);
    
// }

// (4)

// let names = ["ali" , "umer" , "asim" , "rafi" , "salman"];
// let nana = document.querySelector ("#nana");

// for (let i = 0; i < names.length; i++) {
//     nana.innerHTML += `${names [i]} <br>`;
// }

// (5)

// let div = document.querySelector ("#nana").innerHTML = "loding....";

// for (let i = 1; i <= 10; i++) {
//     nana.innerHTML += `loding.... ${i} <br>`;
// }

// (6).

// let num = [20 , 15 , 5]
// let totol = 0;
// for (let i = 0; i < num.length; i++) {
//     totol += num [i];
    

// }
// let p = document.querySelector ("#output").innerHTML = `${totol}`;

// (7).

// let cities = ["karachi" , "quetta" , "lahore"];

// let output = document.querySelector ("#output");

// for (let i = 0; i < cities.length; i++) {
//     output.innerHTML += `${cities [i]} <br>`;
// }

// (8).

// for (let i = 1; i <= 20; i++) {
//     if ( i % 2 === 0) {
//         console.log("i");
//     }
// }

// for (let i = 1; i <= 20; i++) {  // change >= to <=
//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }

// for (let i = 1; i <= 20; i++) {
//     if (i % 2 === 0) 
//         console.log("this is the even number", i);
        
// }

// (10).

// let number = [56 , 34 , 23 , 89 , 12 , 67 , 45];
// let output = document.querySelector ("#output");

// for (let i = 0; i < number.length; i++) {
//     if (number [i] >= 80) {
//         output.innerHTML += `${number [i]}`
//     }else{
//         console.log(number [i]);
        
//     }
    
// }


// (11)

// let div = document.querySelector ("#haha").innerHTML = "tassk is complet                                                                                                               :";

// (12)

// let temps = [30, 35, 32, 40];
// let sum = 0;

// for (let i = 0; i < temps.length; i++) {
//     sum += temps[i];
// }

// let average = sum / temps.length;

// document.getElementById("haha").innerText = "Average Temperature: " + average;

// (13)

// let div = document.querySelector ("#haha");

// for (let i = 1; i <= 100; i++) {
//     div . innerHTML += `${i} <br>`;
// }

// (14)

// let para = document.querySelector ("#output");
// let animal = ["cat" , "dog" , "elephant" , "tiger" , "lion"];

// for (let i = 0; i < animal.length; i++) {
//     para.innerHTML += `${animal [i] } <br>`;
// }
// (15)

// let title = document.querySelector ("#titi").innerText = "welcom to javascript loop";

// (16) Create a loop that prints all numbers between 1 and 50 that are divisible by 5, and log
// them to the console.

// let para = document.querySelector ("#output");

// for (let i = 1; i <= 50; i++) {
//     if (i % 5 === 0) {
//         para.innerHTML += `${i} <br>`; 
//     }else{
//         console.log("not divisible by 5" , [i]);
//     }
// }


// (17)

// let para = document.querySelector ("#output");
// let div = document.querySelector ("#haha");

// let scoer = [85 , 75 , 70 , 95 , 52];

// for (let i = 0; i < scoer.length; i++) {
//     if (scoer [i] >= 90) {
//         para.innerHTML += `hight scoer: ${scoer [i]} <br>`;
// } else if (scoer [i] >= 75 ) {
//         div.innerHTML += ` ${scoer [i]} <br>`;
//     }else{
//         console.log("scoer is low" , scoer [i]);
        
//     }
// }

// (18)

// let div = document.querySelector ("#haha").innerHTML = "Updated successfully";


// (19)

// let number = [1 , 54 , 85 , 23 , 67 , 89 , 12];

// for (let i = 0; i < number.length; i++) {
//     console.log("bigest number is the arry", number[5]);
    
// }
    

// Use a loop to count how many numbers in an array [3, 8, 6, 1, 9, 2] are even.

// let numbers = [3, 8, 6, 1, 9, 2];
// let evenCount = 0;
// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] % 2 === 0) {
//         console.log("even number is found", numbers[i]);
        
//     }
// }

// let arr = [3, 8, 6, 1, 9, 2];
// let newarr = [];
// for (let i = 0; i < arr.length; i++) {
//     newarr.push(arr[i] * 3);
    
    
// }
// console.log(newarr);


// let arr = [2, 4, 6, 8, 10];
// let newArr = [];

// for (let i = 0; i < arr.length; i++) {
//     newArr.push(arr[i] * 3);
// }

// console.log(newArr);


// Loop through an array [1, 3, 5, 7, 9] and count how many elements are greater than 4.

// let arr = [1, 3, 5, 7, 9];
// let count = [];
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > 4) {
//         count++;
//     }
// }
// console.log("number of elements greater than 4:", count);

// let arry = [1, 3, 5, 7, 9];
// let count = 0;
//  for(let i = 0; i < arry.length; i++) {
//     if (arry[i] > 4) {count++;

//     }
//  }
// console.log(count);




