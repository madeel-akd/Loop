// 1. Log fruits
let fruits = ["apple", "banana", "cherry"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// 2. Colors to paragraph
let colors = ["red", "green", "blue"];
let output = document.querySelector("#output");
output.innerText = "";
for (let i = 0; i < colors.length; i++) {
  output.innerText += colors[i] + " ";
}

// 3. 1 to 10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 4. 5 to 1
let i = 5;
while (i >= 1) {
  console.log(i);
  i--;
}

// 5. Names with commas
let namesArr = ["Ali", "Sara", "Ahmed"];
document.querySelector("#names").innerText = namesArr.join(", ");

// 6. Change status text
document.querySelector("#status").innerText = "Loading...";

// 7. Sum of array
let nums = [5, 10, 15];
let sum = 0;
for (let i = 0; i < nums.length; i++) {
  sum += nums[i];
}
document.querySelector("#sum").innerText = sum;

// 8. Cities string
let cities = ["Karachi", "Lahore", "Quetta"];
document.querySelector("#cities").innerText = cities.join(" ");

// 9. Even numbers 1–20
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) console.log(i);
}

// 10. Largest number
let nums2 = [45, 22, 89, 100];
let max = nums2[0];
for (let i = 1; i < nums2.length; i++) {
  if (nums2[i] > max) max = nums2[i];
}
document.querySelector("#max").innerText = max;

// 11. Change result text
document.querySelector("#result").innerText = "Task Complete";

// 12. Average temperature
let temps = [30, 35, 32, 40];
let totalTemp = 0;
for (let i = 0; i < temps.length; i++) {
  totalTemp += temps[i];
}
document.querySelector("#averageTemp").innerText = totalTemp / temps.length;

// 13. Sum 1–100
let totalSum = 0;
for (let i = 1; i <= 100; i++) {
  totalSum += i;
}
document.querySelector("#totalSum").innerText = totalSum;

// 14. Animals paragraph
let animals = ["dog", "cat", "bird"];
document.querySelector("#animals").innerText = animals.join(" ");

// 15. Change title
document.querySelector("#title").innerText = "Welcome to JavaScript!";

// 16. Divisible by 5 (1–50)
for (let i = 1; i <= 50; i++) {
  if (i % 5 === 0) console.log(i);
}

// 17. Scores above 75
let scores = [80, 60, 90, 70];
let countHigh = 0;
for (let i = 0; i < scores.length; i++) {
  if (scores[i] > 75) countHigh++;
}
document.querySelector("#highScores").innerText = countHigh;

// 18. Update message
document.querySelector("#message").innerText = "Updated successfully";

// 19. Subjects list
let subjects = ["Math", "Science", "English"];
document.querySelector("#subjectsList").innerText = subjects.join(", ");

// 20. 10 down to 1
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

// 21. Largest number
let arr1 = [45, 67, 12, 89, 34];
let largest = arr1[0];
for (let i = 1; i < arr1.length; i++) {
  if (arr1[i] > largest) largest = arr1[i];
}
console.log(largest);

// 22. Count even numbers
let arr2 = [3, 8, 6, 1, 9, 2];
let evenCount = 0;
for (let i = 0; i < arr2.length; i++) {
  if (arr2[i] % 2 === 0) evenCount++;
}
console.log(evenCount);

// 23. Average
let arr3 = [20, 30, 40, 50];
let total = 0;
for (let i = 0; i < arr3.length; i++) {
  total += arr3[i];
}
console.log(total / arr3.length);

// 24. Multiply by 3
let arr4 = [2, 4, 6, 8, 10];
let newArr = [];
for (let i = 0; i < arr4.length; i++) {
  newArr.push(arr4[i] * 3);
}
console.log(newArr);

// 25. Greater than 4
let arr5 = [1, 3, 5, 7, 9];
let count = 0;
for (let i = 0; i < arr5.length; i++) {
  if (arr5[i] > 4) count++;
}
console.log(count);

// 26. Divisible by 5 sum
let arr6 = [10, 15, 20, 25, 30];
let sum5 = 0;
for (let i = 0; i < arr6.length; i++) {
  if (arr6[i] % 5 === 0) sum5 += arr6[i];
}
console.log(sum5);

// 27. Check 25 exists
let arr7 = [10, 20, 30, 40, 25];
let found = false;
for (let i = 0; i < arr7.length; i++) {
  if (arr7[i] === 25) found = true;
}
console.log(found);

// 28. Sum of two arrays
let a1 = [1, 2, 3];
let a2 = [4, 5, 6];
let a3 = [];
for (let i = 0; i < a1.length; i++) {
  a3.push(a1[i] + a2[i]);
}
console.log(a3);

// 29. Second largest
let arr8 = [10, 99, 23, 87, 56];
let first = -Infinity;
let second = -Infinity;
for (let i = 0; i < arr8.length; i++) {
  if (arr8[i] > first) {
    second = first;
    first = arr8[i];
  } else if (arr8[i] > second && arr8[i] !== first) {
    second = arr8[i];
  }
}
console.log(second);

// 30. Reverse manually
let arr9 = [1, 2, 3, 4, 5];
let reversed = [];
for (let i = arr9.length - 1; i >= 0; i--) {
  reversed.push(arr9[i]);
}
console.log(reversed);

// 31. Prime numbers 1–50
for (let n = 2; n <= 50; n++) {
  let prime = true;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) prime = false;
  }
  if (prime) console.log(n);
}

// 32. Difference max & min
let arr10 = [11, 4, 99, 2, 47];
let min = arr10[0];
let max2 = arr10[0];
for (let i = 1; i < arr10.length; i++) {
  if (arr10[i] < min) min = arr10[i];
  if (arr10[i] > max2) max2 = arr10[i];
}
console.log(max2 - min);

// 33. Count negative
let arr11 = [0, -1, -5, 6, 8, -3];
let negCount = 0;
for (let i = 0; i < arr11.length; i++) {
  if (arr11[i] < 0) negCount++;
}
console.log(negCount);

// 34. Only odd numbers
let odds = [];
for (let i = 0; i < arr11.length; i++) {
  if (arr11[i] % 2 !== 0) odds.push(arr11[i]);
}
console.log(odds);

// 35. Remove zeros
let arr12 = [0, 1, 0, 3, 0, 5];
let nonZero = [];
for (let i = 0; i < arr12.length; i++) {
  if (arr12[i] !== 0) nonZero.push(arr12[i]);
}
console.log(nonZero);

// 36. Swap first & last
let arr13 = [1, 2, 3, 4, 5, 6];
let temp = arr13[0];
arr13[0] = arr13[arr13.length - 1];
arr13[arr13.length - 1] = temp;
console.log(arr13);

// 37. All even?
let arr14 = [2, 4, 6, 8];
let allEven = true;
for (let i = 0; i < arr14.length; i++) {
  if (arr14[i] % 2 !== 0) allEven = false;
}
console.log(allEven);

// 38. >= average
let arr15 = [5, 10, 15, 20, 25];
let totalAvg = 0;
for (let i = 0; i < arr15.length; i++) {
  totalAvg += arr15[i];
}
let avg = totalAvg / arr15.length;
let countAvg = 0;
for (let i = 0; i < arr15.length; i++) {
  if (arr15[i] >= avg) countAvg++;
}
console.log(countAvg);

// 39. All elements equal
let arr16 = [2, 2, 2, 2, 2];
let same = true;
for (let i = 1; i < arr16.length; i++) {
  if (arr16[i] !== arr16[0]) same = false;
}
console.log(same);
