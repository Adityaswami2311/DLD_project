// Get elements
const inputType = document.getElementById('inputType');
const numberInput = document.getElementById('numberInput');
const convertBtn = document.getElementById('convertBtn');
const decimalOutput = document.getElementById('decimal');
const binaryOutput = document.getElementById('binary');
const octalOutput = document.getElementById('octal');
const hexOutput = document.getElementById('hex');
const errorMessage = document.getElementById('errorMessage');

convertBtn.addEventListener('click', () => {
    const value = numberInput.value.trim();
    const base = parseInt(inputType.value);

    if (!value) {
        showError('Please enter a number.');
        return;
    }

    let decimalValue;

    // Parse input
    try {
        decimalValue = parseInt(value, base);
        if (isNaN(decimalValue)) throw new Error('Invalid number');
    } catch (e) {
        showError('Invalid number for the selected number system.');
        return;
    }

    errorMessage.style.display = 'none';

    // Show converted values
    decimalOutput.textContent = decimalValue.toString(10);
    binaryOutput.textContent = decimalValue.toString(2);
    octalOutput.textContent = decimalValue.toString(8);
    hexOutput.textContent = decimalValue.toString(16).toUpperCase();
});

function showError(msg) {
    errorMessage.textContent = msg;
    errorMessage.style.display = 'block';
}