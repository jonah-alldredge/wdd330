// CLOSURES

function createCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3


// IIFE - IMMEDIATELY INVOKED FUNCTION EXPRESSIONS
// EXECUTED IMMEDIATELY AFTER BEING DEFINED

const counterImmediate = (function () {
  let count = 0;
  return function () {
    count++;
    return count;
  };
})();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

(async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const posts = await response.json();
    console.log(posts);
  } catch (error) {
    console.error('There was a problem fetching the posts:', error);
  }
})();