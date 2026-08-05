const historyEl = document.getElementById('history');
const currentEl = document.getElementById('current');

let current = '0';
let history = '';
let previousValue = null;
let pendingOperator = null;
let shouldResetCurrent = false;

const operatorSymbols = {
  add: '+',
  subtract: '−',
  multiply: '×',
  divide: '÷',
};

function updateDisplay() {
  currentEl.textContent = current;
  historyEl.textContent = history;
}

function inputNumber(digit) {
  if (shouldResetCurrent) {
    current = '0';
    shouldResetCurrent = false;
  }

  if (digit === '.' && current.includes('.')) return;

  if (current === '0' && digit !== '.') {
    current = digit;
  } else {
    current += digit;
  }
}

function applyOperator(a, b, operator) {
  switch (operator) {
    case 'add':
      return a + b;
    case 'subtract':
      return a - b;
    case 'multiply':
      return a * b;
    case 'divide':
      return b === 0 ? NaN : a / b;
    default:
      return b;
  }
}

function formatResult(value) {
  if (Number.isNaN(value)) return 'Erro';
  return parseFloat(value.toFixed(10)).toString();
}

function chooseOperator(action) {
  const value = parseFloat(current);

  if (pendingOperator && !shouldResetCurrent) {
    const result = applyOperator(previousValue, value, pendingOperator);
    current = formatResult(result);
    previousValue = parseFloat(current);
  } else {
    previousValue = value;
  }

  pendingOperator = action;
  history = `${current} ${operatorSymbols[action]}`;
  shouldResetCurrent = true;
}

function equals() {
  if (pendingOperator === null || previousValue === null) return;

  const value = parseFloat(current);
  const result = applyOperator(previousValue, value, pendingOperator);

  history = `${previousValue} ${operatorSymbols[pendingOperator]} ${current} =`;
  current = formatResult(result);

  pendingOperator = null;
  previousValue = null;
  shouldResetCurrent = true;
}

function clearAll() {
  current = '0';
  history = '';
  previousValue = null;
  pendingOperator = null;
  shouldResetCurrent = false;
}

function backspace() {
  if (shouldResetCurrent) return;
  current = current.length > 1 ? current.slice(0, -1) : '0';
}

function percent() {
  const value = parseFloat(current);
  current = formatResult(value / 100);
}

document.querySelectorAll('.btn').forEach((button) => {
  button.addEventListener('click', () => {
    const { number, action } = button.dataset;

    if (number !== undefined) {
      inputNumber(number);
    } else if (action === 'clear') {
      clearAll();
    } else if (action === 'backspace') {
      backspace();
    } else if (action === 'percent') {
      percent();
    } else if (action === 'equals') {
      equals();
    } else if (action in operatorSymbols) {
      chooseOperator(action);
    }

    updateDisplay();
  });
});

document.addEventListener('keydown', (event) => {
  const { key } = event;

  if (/^[0-9]$/.test(key)) {
    inputNumber(key);
  } else if (key === '.') {
    inputNumber('.');
  } else if (key === '+') {
    chooseOperator('add');
  } else if (key === '-') {
    chooseOperator('subtract');
  } else if (key === '*') {
    chooseOperator('multiply');
  } else if (key === '/') {
    event.preventDefault();
    chooseOperator('divide');
  } else if (key === 'Enter' || key === '=') {
    equals();
  } else if (key === 'Backspace') {
    backspace();
  } else if (key === 'Escape') {
    clearAll();
  } else if (key === '%') {
    percent();
  } else {
    return;
  }

  updateDisplay();
});

updateDisplay();
