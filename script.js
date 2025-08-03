function showTool(toolId) {
  const tools = document.querySelectorAll('.tool');
  tools.forEach(tool => {
    tool.classList.add('hidden');
  });
  document.getElementById(toolId).classList.remove('hidden');
}


function calculateBMI() {
  const height = parseFloat(document.getElementById("height").value) / 100;
  const weight = parseFloat(document.getElementById("weight").value);
  if (!height || !weight) {
    document.getElementById("bmi-result").innerText = "Please enter valid inputs.";
    return;
  }
  const bmi = (weight / (height * height)).toFixed(2);
  let category = '';
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 24.9) category = "Normal";
  else if (bmi < 29.9) category = "Overweight";
  else category = "Obese";
  
  document.getElementById("bmi-result").innerText = `Your BMI is ${bmi} (${category})`;
}

function calculateAge() {
  const dobInput = document.getElementById("dob").value;
  const result = document.getElementById("age-result");

  if (!dobInput) {
    result.innerText = "Please select your date of birth.";
    return;
  }

  const dob = new Date(dobInput);
  const today = new Date();

  let ageYears = today.getFullYear() - dob.getFullYear();
  let ageMonths = today.getMonth() - dob.getMonth();
  let ageDays = today.getDate() - dob.getDate();

  if (ageDays < 0) {
    ageMonths--;
    ageDays += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }

  if (ageMonths < 0) {
    ageYears--;
    ageMonths += 12;
  }

  result.innerText = `You are ${ageYears} years, ${ageMonths} months, and ${ageDays} days old.`;
}


const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");

// Load currency options from API
async function loadCurrencies() {
  const res = await fetch("https://open.er-api.com/v6/latest/USD");
  const data = await res.json();
  const currencies = Object.keys(data.rates);

  currencies.forEach(cur => {
    const opt1 = document.createElement("option");
    const opt2 = document.createElement("option");
    opt1.value = opt2.value = cur;
    opt1.text = opt2.text = cur;
    fromCurrency.appendChild(opt1);
    toCurrency.appendChild(opt2);
  });

  fromCurrency.value = "USD";
  toCurrency.value = "INR";
}

loadCurrencies();

async function convertCurrency() {
  const amount = parseFloat(document.getElementById("currency-amount").value);
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const resultField = document.getElementById("currency-result");

  if (!amount || isNaN(amount)) {
    resultField.innerText = "Enter a valid amount.";
    return;
  }

  try {
    const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    const data = await res.json();
    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(2);
    resultField.innerText = `${amount} ${from} = ${converted} ${to}`;
  } catch (err) {
    resultField.innerText = "Conversion failed. Try again.";
  }
}


function convertUnit() {
  const input = parseFloat(document.getElementById("unit-input").value);
  const type = document.getElementById("unit-type").value;
  const resultField = document.getElementById("unit-result");

  if (isNaN(input)) {
    resultField.innerText = "Please enter a valid number.";
    return;
  }

  let result = 0;
  let output = "";

  switch (type) {
    case "cm-in":
      result = input / 2.54;
      output = `${input} cm = ${result.toFixed(2)} inch`;
      break;
    case "in-cm":
      result = input * 2.54;
      output = `${input} inch = ${result.toFixed(2)} cm`;
      break;
    case "kg-lb":
      result = input * 2.20462;
      output = `${input} kg = ${result.toFixed(2)} lb`;
      break;
    case "lb-kg":
      result = input / 2.20462;
      output = `${input} lb = ${result.toFixed(2)} kg`;
      break;
    default:
      output = "Invalid conversion.";
  }

  resultField.innerText = output;
}


function generateQR() {
  const qrText = document.getElementById("qr-text").value;
  const output = document.getElementById("qr-output");

  if (!qrText.trim()) {
    output.innerHTML = "Please enter text or a URL.";
    return;
  }

  const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(qrText)}&size=200x200`;

  output.innerHTML = `<img src="${apiUrl}" alt="QR Code" />`;
}
