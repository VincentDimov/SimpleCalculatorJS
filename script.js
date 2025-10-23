// --- Skapa huvudcontainer ---
const container = document.createElement('div');
container.style.fontFamily = 'Arial, sans-serif';
container.style.padding = '30px';
container.style.maxWidth = '400px';
container.style.margin = '50px auto';
container.style.borderRadius = '15px';
container.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
container.style.background = 'linear-gradient(to bottom, #f0f4f8, #d9e2ec)';
document.body.style.backgroundColor = '#cdd9e5';
document.body.appendChild(container);

// --- Rubrik ---
const heading = document.createElement('h2');
heading.textContent = 'Snygg Kalkylator';
heading.style.textAlign = 'center';
heading.style.marginBottom = '20px';
container.appendChild(heading);

// --- Inputfält ---
function createInput(labelText) {
  const label = document.createElement('label');
  label.textContent = labelText;
  label.style.display = 'block';
  label.style.marginTop = '15px';

  const input = document.createElement('input');
  input.type = 'number';
  input.style.width = '100%';
  input.style.padding = '10px';
  input.style.marginTop = '5px';
  input.style.borderRadius = '8px';
  input.style.border = '1px solid #ccc';
  input.style.boxSizing = 'border-box';

  container.appendChild(label);
  container.appendChild(input);
  return input;
}

const input1 = createInput('Tal 1:');
const input2 = createInput('Tal 2:');

// --- Resultatfält ---
const resultDisplay = document.createElement('p');
resultDisplay.style.fontWeight = 'bold';
resultDisplay.style.fontSize = '18px';
resultDisplay.style.textAlign = 'center';
resultDisplay.style.marginTop = '25px';
container.appendChild(resultDisplay);

// --- Knappfunktion ---
function createButton(text, bgColor) {
  const button = document.createElement('button');
  button.textContent = text;
  button.style.padding = '10px 20px';
  button.style.margin = '10px 5px 0 5px';
  button.style.border = 'none';
  button.style.borderRadius = '12px';
  button.style.cursor = 'pointer';
  button.style.fontSize = '16px';
  button.style.fontWeight = 'bold';
  button.style.transition = '0.3s';
  button.style.backgroundColor = bgColor;
  button.style.color = '#fff';

  // Hover-effekt
  button.addEventListener('mouseenter', () => {
    button.style.opacity = '0.8';
    button.style.transform = 'scale(1.05)';
  });
  button.addEventListener('mouseleave', () => {
    button.style.opacity = '1';
    button.style.transform = 'scale(1)';
  });

  container.appendChild(button);
  return button;
}

// --- Skapa knappar ---
const addBtn = createButton('Addera (+)', '#4CAF50');
const subtractBtn = createButton('Subtrahera (-)', '#FF9800');
const multiplyBtn = createButton('Multiplicera (×)', '#2196F3');
const divideBtn = createButton('Dividera (÷)', '#9C27B0');

// --- Funktion för att hämta tal ---
function getValues() {
  const num1 = parseFloat(input1.value);
  const num2 = parseFloat(input2.value);
  return { num1, num2 };
}

// --- Event listeners ---
addBtn.addEventListener('click', () => {
  const { num1, num2 } = getValues();
  const sum = num1 + num2;
  resultDisplay.textContent = `Resultat: ${sum}`;
  resultDisplay.style.color = '#2e7d32';
});

subtractBtn.addEventListener('click', () => {
  const { num1, num2 } = getValues();
  const difference = num1 - num2;
  resultDisplay.textContent = `Resultat: ${difference}`;
  resultDisplay.style.color = '#e65100';
});

multiplyBtn.addEventListener('click', () => {
  const { num1, num2 } = getValues();
  const product = num1 * num2;
  resultDisplay.textContent = `Resultat: ${product}`;
  resultDisplay.style.color = '#1565c0';
});

divideBtn.addEventListener('click', () => {
  const { num1, num2 } = getValues();
  if (num2 === 0) {
    resultDisplay.textContent = 'Kan inte dividera med 0!';
    resultDisplay.style.color = '#b71c1c';
  } else {
    const quotient = num1 / num2;
    resultDisplay.textContent = `Resultat: ${quotient}`;
    resultDisplay.style.color = '#6a1b9a';
  }
});
