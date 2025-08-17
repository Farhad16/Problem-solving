const twoSum = (nums, target) => {
  const obj = {};
  for (let i = 0; i < nums.length; i++) {
    const pair = target - nums[i];
    if (obj[pair] !== undefined) {
      return [obj[pair], i];
    } else {
      obj[nums[i]] = i;
    }
  }
};

const numbers = [2, 4, 5, 6, 7, 11, 15];
const target = 18;

const result = twoSum(numbers, target);
console.log(result);
