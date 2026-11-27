function scholarship(marks, attendance) {
    // Returns "Yes" if marks are 90 or above, 
    // OR if marks are 80 or above AND attendance is 90 or above.
    if ((marks >= 80 && attendance >= 90) || marks >= 90) {
        return "Yes";
    } else {
        return "No";
    }
}

// Example usage:
console.log(scholarship(85, 95)); // Output: "Yes"
console.log(scholarship(75, 95)); // Output: "No"
console.log(scholarship(92, 60)); // Output: "Yes"