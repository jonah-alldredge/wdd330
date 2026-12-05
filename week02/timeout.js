const display = document.querySelector('#countdown');
const button = document.querySelector('#startButton');

let time = 10;

button.addEventListener('click', () => {
  setInterval(() => {
    if (time >= 0) {
      display.textContent = time;
      time--;
    } else {
      setTimeout(() => {
        display.textContent = 'Times Up!';
      }, 0);
    }
  }, 1000)
});