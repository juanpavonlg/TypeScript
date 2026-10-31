function isNumber(s: string): boolean {
  return (
    /^[^.]*\.?[^.]*$/.test(s) && /^[+-]?\.?\d+(\.\d*)?([Ee][+-]?\d+)?$/.test(s)
  );
} // isNumber()

console.log(isNumber("0"));
console.log(isNumber("e"));
console.log(isNumber("."));
console.log(isNumber(".1."));
