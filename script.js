const buttons = document.querySelectorAll('button');
const display = document.getElementById('display');

const clearResult = () => {
  display.value = '';
};

const calculateResult = () => {
  display.value = eval(display.value);
};

const appendValue = (buttonValue) => {
  display.value += buttonValue;
};

const deleteNum = () => {
  display.value = display.value.slice(0, -1);
};

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener('click', () => {
    const buttonValue = buttons[i].textContent;

    if (buttonValue === 'AC') {
      clearResult();
    } else if (buttonValue === '=') {
      calculateResult();
    } else if (buttonValue === 'C') {
      deleteNum();
    } else {
      appendValue(buttonValue);
    }
  });
}
