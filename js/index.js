const drumButtons = document.querySelectorAll('.drum');

drumButtons.forEach(button => {
  button.addEventListener('click', () => {
    const buttonClass = button.classList[1];
    playSound(buttonClass);
    buttonAnimation(buttonClass);
  });
});

document.addEventListener('keydown', (event) => {
  playSound(event.key);
  buttonAnimation(event.key);
});

function playSound(key) {
  let sound;
  switch (key) {
    case 'w':
      sound = new Audio('sounds/tom1.mp3');
      break;
    case 'a':
      sound = new Audio('sounds/tom2.mp3');
      break;
    case 's':
      sound = new Audio('sounds/tom3.mp3');
      break;
    case 'd':
      sound = new Audio('sounds/tom4.mp3');
      break;
    case 'j':
      sound = new Audio('sounds/snare.mp3');
      break;
    case 'k':
      sound = new Audio('sounds/crash.mp3');
      break;
    case 'l':
      sound = new Audio('sounds/kick.mp3');
      break;
    default:
      return;
  }
  sound.play();
}

function buttonAnimation(currentKey) {
  const activeButton = document.querySelector(`.${currentKey}`);
  if (activeButton) {
    activeButton.classList.add('pressed');
    setTimeout(() => {
      activeButton.classList.remove('pressed');
    }, 100);
  }
}