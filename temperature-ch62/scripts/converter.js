function convertTemperature() {
      // Get values from inputs
      const tempInput = document.getElementById('temperature').value;
      const scaleInput = document.getElementById('scale').value.toUpperCase();
      const resultElement = document.getElementById('result');

      // Convert input to number
      const temperature = parseFloat(tempInput);

      // Check if input is valid
      if (isNaN(temperature)) {
        resultElement.innerText = "Please enter a valid number for temperature.";
        return;
      }

      // Perform conversion based on scale
      if (scaleInput === "C") {
        const fahrenheit = (temperature * 9/5) + 32;
        resultElement.innerText = `${temperature}°C is ${fahrenheit.toFixed(2)}°F`;
      } else if (scaleInput === "F") {
        const celsius = (temperature - 32) * 5/9;
        resultElement.innerText = `${temperature}°F is ${celsius.toFixed(2)}°C`;
      } else {
        resultElement.innerText = "Please enter a valid scale (C or F).";
      }
    }