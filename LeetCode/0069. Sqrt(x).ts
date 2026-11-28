function mySqrt(x: number): number {
  let [l, r] = [0, x];
  while (l <= r) {
    const m = ((l + r) / 2) | 0;
    const pow = m * m;
    if (pow === x) {
      return m;
    } else if (pow < x) {
      l = m + 1;
    } else {
      r = m - 1;
    }
  }
  return l - 1;
} // mySqrt()

console.log(mySqrt(4));
console.log(mySqrt(8));
console.log(mySqrt(1));
console.log(mySqrt(25));
console.log(mySqrt(0));
console.log(mySqrt(3));
