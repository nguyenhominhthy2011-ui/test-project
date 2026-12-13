// console.log("lesson3");
// let result = 0 / 0;
// console.log(result);
// let result1 = 1 / 0;
// console.log(result1);
// let x = 5;
// let y = 10;
// let sum = x + y;
// console.log(sum);
// sum = sum + 5;
// console.log("sum moi:", sum);
// let sosanh = 5;
// console.log("sum lon hon hoac bang sosanh", sum >= sosanh);

// let a = true;
// let b = false;
// console.log(a && b); // mot trong 2 la false thi se tra ve false
// console.log(a && true); // ca hai deu la true thi se true

// let scoops = 0;
// if (scoops >= 5) {
//   alert("Eat faster, ice cream is going to melt");
// } else if (scoops == 3) {
//   alert("Ice cream is running low !");
// } else if (scoops == 2) {
//   alert("Going once !");
// } else if (scoops == 1) {
//   alert("Going twice");
// } else if (scoops == 0) {
//   alert("Gone!");
// } else {
//   alert("still lots of ice cream left, come and get it.");
// }

// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }
// let i =1;
// while(i <= 50)
// {
//     console.log(i);
//     i++
// }
// let i = 400;
// do {
//   console.log(i);
//   i++;
// } while (i < 49);
let n;

do {
  n = Number(prompt("Nhap n: "));

  if (n < 0) {
    alert("Vui long nhap lai!");
  }
} while (n < 0);

if (n > 0) {
  alert(n + " la so duong");
}
