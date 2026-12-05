// this = reference to the object where THIS is used
//        (the object depends on the immediate context)
//        person.name = this.name

const person1 = {
  name: 'Spongebob',
  favFood: 'hamburgers',
  sayHello: function () { console.log(`Hi! I am ${this.name}`) }, // person1.name
  eat: function () { console.log(`${this.name} is eating ${this.favFood}`) }
}
const person2 = {
  name: 'Patrick',
  favFood: 'pizza',
  sayHello: function () { console.log(`Hi! I am ${this.name}`) }, // person2.name
  eat: function () { console.log(`${this.name} is eating ${this.favFood}`) } // person2.name - person2.favFood
}

person1.eat();
person2.eat();

// THIS KEYWORD DOES NOT WORK WITH ARROW FUNCTIONS
// Whenever you use the THIS keyword outside of any function it references the window object







// EXAMPLE 1
const person = {
  name: 'Maria',
  greet: function () {
    console.log(`Hello, my name is ${this.name}`);
  }
};

person.greet();

// EXAMPLE 2
const greetFunction = person.greet; // Extracting the method
// greetFunction(); // Throws error because 'this' is null


// HOW TO FIX - EXAMPLE 3 - USING THE BIND() method
const fixGreetFunction = person.greet.bind(person); // Binding 'this' to person:
fixGreetFunction();

// USING ARROW FUNCTION - EXAMPLE 4
const arrowPerson = {
  name: 'Maria',
  greet: () => {
    console.log(`Hello, my name is ${this.name}`); // Arrow function does not bind 'this to the object'
  }
}

arrowPerson.greet();

const button = document.querySelector('#button');
button.addEventListener('click', function() {
  console.log(this); // 'this' refers to the button element
})