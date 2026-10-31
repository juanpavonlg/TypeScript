function singleNumber(nums: number[]): number {
  return nums.reduce((a, e) => a ^ e);
} // singleNumber()

console.log(singleNumber([2, 2, 1]));
console.log(singleNumber([4, 1, 2, 1, 2]));
console.log(singleNumber([1]));
