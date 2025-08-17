function generate(numRows) {
  const result = [[1]];

  for (let i = 1; i < numRows; i++) {
    result.push([1]);
    for (let j = 1; j < i; j++) {
      result[i].push(result[i - 1][j - 1] + result[i - 1][j]);
    }
    result[i].push(1);
  }

  return result;
}

const numRows = 5;
console.log(generate(numRows));
