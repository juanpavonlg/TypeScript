function hammingWeight(n: number): number {
  let ones = 0;
  while (n) {
    n &= n - 1;
    ones++;
  }
  return ones;
} // hammingWeight()

console.log(hammingWeight(11));
console.log(hammingWeight(128));
console.log(hammingWeight(2147483645));
