const sumAll = function (num1, num2) {
  if (
    !Number.isInteger(num1) ||
    !Number.isInteger(num2) ||
    num1 <= 0 ||
    num2 <= 0
  ) {
    return "ERROR";
  }

  const smallestNum = num1 <= num2 ? num1 : num2;
  const largestNum = num1 > num2 ? num1 : num2;

  if (smallestNum === largestNum) {
    return smallestNum + largestNum;
  }

  let result = 0;

  for (let i = smallestNum; i <= largestNum; i++) {
    result += i;
  }

  return result;
};

// Do not edit below this line
module.exports = sumAll;
