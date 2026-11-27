let end = 20; // Maximum boundary

// 1. Print numbers 1 to 10 on one line
let start1 = 1;
let step1 = 1;
let line1 = "";

for (let i = start1; i <= 10; i += step1) {
    line1 += i + " ";
}
console.log(line1.trim());

// 2. Print even numbers from 2 to 20 (changing only start and step)
let start2 = 2;
let step2 = 2;
let line2 = "";

for (let i = start2; i <= end; i += step2) {
    line2 += i + " ";
}
console.log(line2.trim());