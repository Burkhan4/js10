// Oson (Easy):
// 1
function reverseArray(arr) {
return arr.reverse();
}
// 2
function toUpper(str) {
return str.toUpperCase();
}
// 3
function addElement(arr, el) {
arr.push(el);
return arr;
}
// 4
function getLength(arr) {
return arr.length;
}
// 5
function replaceWord(str, oldWord, newWord) {
return str.replace(oldWord, newWord);
}
// 6
function firstElement(arr) {
return arr[0];
}
// 7
function stringLength(str) {
return str.length;
}
// 8
function addToStart(arr, el) {
arr.unshift(el);
return arr;
}
// 9
function toLower(str) {
return str.toLowerCase();
}
// 10
function arrayToString(arr) {
return arr.join(', ');
}
// O'rta daraja (Medium):
// 1
function sortAscending(arr) {
return arr.sort((a, b) => a - b);
}
// 2
function splitString(str) {
return str.split(', ');
}
// 3
function hasValue(arr, val) {
return arr.some(item => item === val);
}
// 4
function getSubstring(str, start, end) {
return str.substring(start, end);
}
// 5
function evenNumbers(arr) {
return arr.filter(item => item % 2 === 0);
}
// 6
function containsWord(str, word) {
return str.includes(word);
}
// 7
function findIndex(arr, val) {
return arr.indexOf(val);
}
// 8
function sliceArray(arr, start, end) {
return arr.slice(start, end);
}
// 9
function sumArray(arr) {
return arr.reduce((acc, item) => acc + item, 0);
}
// 10
function replaceAllDashes(str) {
return str.replace(/-/g, ' ');
}
// 11
function maxValue(arr) {
return Math.max(...arr);
}
// 12
function sortStrings(arr) {
return arr.sort();
}
// 13
function allEven(arr) {
return arr.every(item => item % 2 === 0);
}
// 14
function reverseString(str) {
return str.split('').reverse().join('');
}
// 15
function addTwo(arr) {
return arr.map(item => item + 2);
}
// Murakkab (Hard):
// 1
function isPalindrome(str) {
const reversed = str.split('').reverse().join('');
return str === reversed;
}
// 2
function randomSelect(arr, n) {
const shuffled = arr.slice().sort(() => Math.random() - 0.5);
return shuffled.slice(0, n);
}
// 3
function uniqueWords(str) {
return [...new Set(str.split(' '))];
}
// 4
function flattenArray(arr) {
return arr.flat(Infinity);
}
// 5
function capitalizeWords(str) {
return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}