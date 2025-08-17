function searchInsert(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] >= target) {
      return i;
    }
  }
  return nums.length;
}
const numRows = [1, 3, 5, 6];
console.log(searchInsert(numRows, 2));
