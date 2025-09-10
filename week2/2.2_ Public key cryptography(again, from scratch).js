const str = "hello";
const binaryRepresentation = new TextEncoder().encode(str);
console.log(binaryRepresentation);

let x = 17;
console.log(x.toString(16).padStart(2, "0"));

const newArray = new Uint8Array([72, 101, 108, 108, 111]);

function convertToHex(array) {
   hexString = "";
  for (let i = 0; i < array.length; i++) {
    hexString += array[i].toString(16).padStart(2, "0");
  }
  return hexString;
}
const hexString = convertToHex(newArray);
console.log(hexString);
