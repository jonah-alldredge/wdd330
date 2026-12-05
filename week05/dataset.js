const element = document.querySelector('#myElement');
element.dataset.userId = '12345';


const items = document.querySelectorAll('#items li');
items.forEach(item => {
  console.log('Name: ', item.dataset.name)
  console.log('Category: ', item.dataset.category);
  console.log('Color: ', item.dataset.color);
});

const name = document.querySelectorAll('data-name');
const category = document.querySelectorAll('data-category');
const color = document.querySelectorAll('data-color');

