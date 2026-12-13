let animal = ["con gấu ", " con mèo", " con chó"];
console.log(animal[1]);
for (let i = 0; i < animal.lenght; i++) {
  console.log(animal[i]);
}
animal.push(5, 10);
console.log(animal);

animal.splice(1, 1, " new"); // thay thế //
console.log(animal);
const animal1 = ["con gấu ", " con mèo", " con chó"];
console.log(animal1.indexOf("con gấu"));

// let tên = " Minh Thy";
// let tuổi = 15;
// let school = " Phú Nhuận";

let person = { firstName: "Minh", lastName: " Thy", age: 15 };
console.log(person.firstName);

for (let key in person) {
  console.log(key);
}
person.gender = " female";
console.log("gender");

person["job"] = " student";
console.log("job");

delete person.age;
console.log(person);

// bài tập
let hocSinh = [
  { ten: "Thy", tuoi: 15, lop: "10A07" },
  { ten: "Linh", tuoi: 15, lop: "10A08" },
  { ten: "Ngoc", tuoi: 15, lop: "10A09" },
];

let personality = { ten: "Hang", tuoi: 15, lop: "10A010" };
hocSinh.push(personality);
console.log(hocSinh);

for (let i = 0; i < hocSinh.length; i++) {
  console.log(hocSinh[i]);
}
hocSinh;
let accsess = document.getElementById("ls4");
let code = access.innerHTML;
code += "midnight";
alert(code);
access.innerHTML = code;
