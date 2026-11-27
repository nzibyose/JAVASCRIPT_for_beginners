let savings = 0;
let weeks = 0;
const weeklyDeposit = 1500;
const goal = 10000;

while (savings < goal) {
    weeks++;
    savings += weeklyDeposit;
}

console.log(`Weeks needed: ${weeks}`);
console.log(`Total amount saved: ${savings} RWF`);