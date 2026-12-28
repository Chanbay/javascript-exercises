const convertToCelsius = function (fahrenheit) {
  return Number((((fahrenheit - 32) * 5) / 9).toFixed(1));
};

const convertToFahrenheit = function (calsius) {
  return Number(((calsius / 5) * 9 + 32).toFixed(1));
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit,
};
