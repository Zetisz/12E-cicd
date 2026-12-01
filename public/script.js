const h1 = document.getElementById('title');
const button = document.getElementById('changeMode');
let isDarkMode = false;

button.addEventListener('click', () => {
  isDarkMode = !isDarkMode;
  h1.style.color = isDarkMode ? 'white' : 'black';
  document.body.style.backgroundColor = isDarkMode ? 'black' : 'white';
});