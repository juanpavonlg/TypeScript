function addBinary(a: string, b: string): string {
  let ans = "";
  let carry = 0;
  const len = Math.max(a.length, b.length);
  [a, b] = [a.padStart(len, "0"), b.padStart(len, "0")];
  for (let i = len - 1; i >= 0; i--) {
    const sum = +a[i] + +b[i] + carry;
    ans = (sum % 2) + ans;
    carry = (sum / 2) | 0;
  }
  return (carry ? carry : "") + ans;
} // addBinary()

console.log(addBinary("11", "1"));
console.log(addBinary("1010", "1011"));
