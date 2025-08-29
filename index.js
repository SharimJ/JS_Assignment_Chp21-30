// 1.Strings : Measure lenght and extract parts

// var str  = "Hello Wolrd";
// console.log(str.length);

// var str = "Hello World!";
// var sub = str.substring(6, 12);  
// console.log(sub);

// var sentence = "The cat is sleeping";
 //console.log(sentence.includes("cat"));

// console.log(sentence.indexOf("sleep"));

//2.Strings: Finding a character at a location

// var text = "JavaScript";
// console.log(text.charAt(3));

// var text = "progamming";
// console.log(text.charAt(text.length - 1));

//3.Rounding Numbers

// var num = 7.8;
// console.log(Math.round(num));

// var num = 5.9;
// console.log(Math.floor(num));

// var num = 4.3;
// console.log(Math.ceil(num));

//4.Generating random numbers

// console.log(Math.random());

// console.log(Math.ceil(Math.random() * 10));

// let strNum = "100";
// let num = parseInt(strNum);
// console.log(num);

// let strFloat = "3.141";
// let num = parseFloat(strFloat);
// console.log(num);

//4.Converting strings to numbers and numbers to strings

// let num = 250;
// let str = num.toString();
// console.log(str);

// let strNum = "45.67";
// let num = Number(strNum);
// console.log(num); 

// let num = 5.6789;
// console.log(num.toFixed(2)); 

let num = 3.1415926535;

// toFixed(4) limits to 4 decimal places
console.log(num.toFixed(4));  // Output: 3.1416
