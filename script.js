/* ============================================
   CALCULATOR SCRIPT
   Simple, clean implementation
   ============================================ */

// ========== STATE ==========
var currentInput = '0';
var previousInput = '';
var operator = '';
var shouldReset = false;

// ========== DOM ELEMENTS ==========
var expressionEl = document.getElementById('expression');
var resultEl = document.getElementById('result');

// ========== INITIALIZE ==========
function init() {
    // Get all buttons
    var buttons = document.querySelectorAll('.btn');
    
    // Add click event to each button
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener('click', onButtonClick);
    }
    
    // Add keyboard support
    document.addEventListener('keydown', onKeyPress);
    
    // Show initial display
    updateDisplay();
}

// ========== BUTTON CLICK HANDLER ==========
function onButtonClick(e) {
    var btn = e.target;
    var action = btn.getAttribute('data-action');
    var value = btn.getAttribute('data-value');
    
    handleAction(action, value);
}

// ========== KEYBOARD HANDLER ==========
function onKeyPress(e) {
    var key = e.key;
    
    // Numbers
    if (key >= '0' && key <= '9') {
        handleAction('number', key);
    }
    // Operators
    else if (key === '+') {
        handleAction('operator', '+');
    }
    else if (key === '-') {
        handleAction('operator', '-');
    }
    else if (key === '*') {
        handleAction('operator', '*');
    }
    else if (key === '/') {
        e.preventDefault();
        handleAction('operator', '/');
    }
    // Equals
    else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        handleAction('equals', null);
    }
    // Clear
    else if (key === 'Escape' || key === 'c' || key === 'C') {
        handleAction('clear', null);
    }
    // Backspace
    else if (key === 'Backspace') {
        handleAction('backspace', null);
    }
    // Decimal
    else if (key === '.') {
        handleAction('decimal', null);
    }
    // Percent
    else if (key === '%') {
        handleAction('percent', null);
    }
    // Power
    else if (key === '^') {
        handleAction('power', null);
    }
}

// ========== MAIN ACTION HANDLER ==========
function handleAction(action, value) {
    if (action === 'number') {
        inputNumber(value);
    }
    else if (action === 'operator') {
        inputOperator(value);
    }
    else if (action === 'equals') {
        calculate();
    }
    else if (action === 'clear') {
        clearAll();
    }
    else if (action === 'backspace') {
        backspace();
    }
    else if (action === 'decimal') {
        inputDecimal();
    }
    else if (action === 'percent') {
        inputPercent();
    }
    else if (action === 'power') {
        inputOperator('^');
    }
    
    updateDisplay();
}

// ========== INPUT FUNCTIONS ==========
function inputNumber(num) {
    if (shouldReset) {
        currentInput = num;
        shouldReset = false;
    } else if (currentInput === '0') {
        currentInput = num;
    } else if (currentInput.length < 12) {
        currentInput = currentInput + num;
    }
}

function inputOperator(op) {
    // If we have a pending calculation, do it first
    if (operator !== '' && previousInput !== '' && !shouldReset) {
        calculate();
    }
    
    previousInput = currentInput;
    operator = op;
    shouldReset = true;
}

function inputDecimal() {
    if (shouldReset) {
        currentInput = '0.';
        shouldReset = false;
    } else if (currentInput.indexOf('.') === -1) {
        currentInput = currentInput + '.';
    }
}

function inputPercent() {
    var num = parseFloat(currentInput);
    currentInput = String(num / 100);
}

function backspace() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
}

function clearAll() {
    currentInput = '0';
    previousInput = '';
    operator = '';
    shouldReset = false;
    resultEl.classList.remove('error');
}

// ========== CALCULATE ==========
function calculate() {
    // Need both operands and operator
    if (previousInput === '' || operator === '') {
        return;
    }
    
    var a = parseFloat(previousInput);
    var b = parseFloat(currentInput);
    var result;
    
    // Do the math
    if (operator === '+') {
        result = a + b;
    }
    else if (operator === '-') {
        result = a - b;
    }
    else if (operator === '*') {
        result = a * b;
    }
    else if (operator === '/') {
        if (b === 0) {
            resultEl.textContent = 'Error';
            resultEl.classList.add('error');
            currentInput = '0';
            previousInput = '';
            operator = '';
            shouldReset = true;
            return;
        }
        result = a / b;
    }
    else if (operator === '^') {
        result = Math.pow(a, b);
    }
    
    // Round to avoid floating point issues
    result = Math.round(result * 1000000000) / 1000000000;
    
    // Update state
    currentInput = String(result);
    previousInput = '';
    operator = '';
    shouldReset = true;
}

// ========== UPDATE DISPLAY ==========
function updateDisplay() {
    // Show expression if we have an operator
    if (previousInput !== '' && operator !== '') {
        var opSymbol = operator;
        if (operator === '*') opSymbol = '×';
        if (operator === '/') opSymbol = '÷';
        if (operator === '-') opSymbol = '−';
        expressionEl.textContent = previousInput + ' ' + opSymbol;
    } else {
        expressionEl.textContent = '';
    }
    
    // Show current number
    resultEl.textContent = formatNumber(currentInput);
    resultEl.classList.remove('error');
}

function formatNumber(str) {
    if (!str) return '0';
    
    var num = parseFloat(str);
    
    // Scientific notation for very large/small numbers
    if (Math.abs(num) >= 1e10 || (Math.abs(num) < 1e-6 && num !== 0)) {
        return num.toExponential(4);
    }
    
    return str;
}

// ========== START ==========
init();