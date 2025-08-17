const majorityElement = (nums) => {
  let maxCount = 0;
  let maxN = 0;
  for (const n of nums) {
    if (maxCount === 0) {
      maxN = n;
    }
    maxCount = n === maxN ? maxCount + 1 : maxCount - 1;
  }
  return maxN;
};

const nums = [3, 3, 2, 3, 2, 2, 2, 2];
const result = majorityElement(nums);
console.log(result);
