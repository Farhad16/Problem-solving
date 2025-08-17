const removeDuplicateFromSortedArray = (nums) => {
  let j = 0;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== nums[j]) {
      j++;
      nums[j] = nums[i];
    }
  }
  return j + 1;
};

const numbers = [0, 0, 1, 1, 2, 2, 2, 2, 3, 3, 4];

const result = removeDuplicateFromSortedArray(numbers);
console.log(result);
