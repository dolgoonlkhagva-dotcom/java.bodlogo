//4
//let i = 0;
//while (i < 21) {
// if (i % 2 !== 0) {
//  console.log(i, "sondgoi");
// }
// i++;
//}

//5
// let i = 0;
// while (i < 42) {
//   if (i % 2 == 0) {
//     console.log(i, "tegsh");
//   }
//   i++;
// }

//6
// let i = 0;
// let sum = 0;
// while (i < 20) {
//   if (i % 2 == 0) {
//     sum = sum + i;
//     console.log(i, "tegsh");
//   }
//   i++;
//   console.log("niilber", sum);
// }

// 7
// let i = 0;
// let sum = 0;
// while (i < 41) {
//   if (i % 2 !== 0) {
//     sum = sum + i;
//     console.log(i, "sondgoi");
//   }
//   i++;
//   console.log(sum, "niilber");
// }

//8
// let i = 0;
// let sum = 0;
// while (i < 25) {
//   if (i) {
//     sum = sum + i;
//     console.log("niilber", i);
//   }
//   i++;
//   console.log("niilber", sum);
// }

//9
// let i = 100;
// let sum = 100;
// while (i < 101) {
//   sum = sum + i;
//   console.log(i, "niilber");
//   i++;
// }

//1
// const numbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
// for (i = 0; i > numbres.lenght; i++) {
//   text += numbers[i];
//   console.log(numbers);
// }

//2
// let n = 3;

// for (i = 1; i <= 10; i++) {
//   console.log("3*i=", n * i);
// }

//3
// let result = [2];
// for (i = 0; i < 5; i++) {
//   result *= 2;
// }
// console.log(result);

// //4 111
//  const number =[111]
//  let ( )

// let i = 0;
// let sum = 0;
// while (i < 25) {
//   if (i) i % 2 == 0;
//   else if (i % 3 == 0) sum = sum + i;
//   console.log(i);
// }

// let i = 0;

// while (i < 10) {
//   console.log("while loop");
//   i++;
// }
// const n = 5;
// for (let i = 2; i < 3; i++) {
//   console.log(n ** i);
// }

// //5^2
// //5*5

//

// let i = 0;
// while (i < 101) {
//   if (i % 2 == 0);
//   console.log(i);
// }

// const value = prompt(too oruul )

// const number = 7;
// let isCorrect = false;

// while (isCorrect === false) {
//   let value = prompt("too oruulaarai ;)");
//   value2 = Number(value);
//   if (value === null) {
//     break;
//   }
//   if (value2 === number) {
//     console.log("win");
//     break;
//   } else {
//     console.log("lose");
//     break;
//   }
// }
// const randomValue = 1;
// let isCorrect = false;
// const randomNumber = Math.floor(Math.random() * 10) + 1;

// while (isCorrect === false) {
//   let value = prompt("Too oruulaarai 😸");

//   if (Value === null) {
//     console.log("Game stopped");
//     break;
//   }

//   let value2 = Number(value);

//   if (value2 === randomNumber) {
//     console.log("win🥳");
//     isCorrect = true;
//     break;
//   } else {
//     console.log("lose, try again 🥺");
//   }
// }

// let isCorrect = false;
// const randomNumber = Math.floor(Math.ramdom() * 10) + 1;

// while (isCorrect === false) {
//   let value = prompt("Too oruulaarai 😸");

//   if (value === null) {
//     console.log("Game stopped");
//     break;
//   }

//   let value2 = Number(value);

//   if (value2 === number) {
//     console.log("win🥳");
//     isCorrect = true;
//     break;
//   } else {
//     console.log("lose, try again 🥺");
//   }
// }

let isCorrect = false;
// let attemps = 10;
let number;

const randomNumber = Math.floor(Math.random() * 10) + 1;

while (true) {
  let value = prompt("Too oruulaarai 😸");

  if (value === null || value === "") {
    console.log("Game stopped");
    break;
  }

  let value2 = Number(value);

  if (value2 === randomNumber) {
    console.log(number);

    console.log("win🥳");
    break;
  } else {
    console.log("lose, try again 🥺");
    continue;
  }
}
