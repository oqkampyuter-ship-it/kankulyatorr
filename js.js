  let currentInput = '';
  let justCalculated = false;

  const display    = document.getElementById('display');
  const expression = document.getElementById('expression');

  function updateDisplay(val) {
    display.classList.remove('error');
  
    const formatted = val
      .replace(/\*/g, '×')
      .replace(/\//g, '÷');
    display.textContent = formatted || '0';
  }

  function appendValue(val) {

    if (justCalculated) {
      const isOperator = ['+', '-', '*', '/', '%'].includes(val);
      if (!isOperator) {
        currentInput = '';
        expression.textContent = '';
      }
      justCalculated = false;
    }


    if (val === '.') {
      const parts = currentInput.split(/[\+\-\*\/\%]/);
      const last = parts[parts.length - 1];
      if (last.includes('.')) return;
    }


    if (val === '0' && currentInput === '0') return;

    currentInput += val;
    updateDisplay(currentInput);
    animateDisplay();
  }

  function clearAll() {
    currentInput = '';
    expression.textContent = '';
    justCalculated = false;
    display.textContent = '0';
    display.classList.remove('error');
  }

  function backspace() {
    if (justCalculated) { clearAll(); return; }
    currentInput = currentInput.slice(0, -1);
    updateDisplay(currentInput);
  }

  function calculate() {
    if (!currentInput) return;

 
    const expr = currentInput
      .replace(/×/g, '*')
      .replace(/÷/g, '/');

    expression.textContent = currentInput.replace(/\*/g, '×').replace(/\//g, '÷') + ' =';

    try {
     
      const result = Function('"use strict"; return (' + expr + ')')();

      if (!isFinite(result)) throw new Error('Noto\'g\'ri');

      const rounded = parseFloat(result.toPrecision(12));
      currentInput = String(rounded);
      updateDisplay(currentInput);
      animateDisplay();
      justCalculated = true;
    } catch {
      display.textContent = 'Xato!';
      display.classList.add('error');
      currentInput = '';
      justCalculated = false;
    }
  }

  function animateDisplay() {
    display.classList.remove('animate');
    void display.offsetWidth; 
    display.classList.add('animate');
  }

 
  document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendValue(e.key);
    else if (e.key === '+') appendValue('+');
    else if (e.key === '-') appendValue('-');
    else if (e.key === '*') appendValue('*');
    else if (e.key === '/') { e.preventDefault(); appendValue('/'); }
    else if (e.key === '%') appendValue('%');
    else if (e.key === '.') appendValue('.');
    else if (e.key === 'Enter' || e.key === '=') calculate();
    else if (e.key === 'Backspace') backspace();
    else if (e.key === 'Escape') clearAll();
  });