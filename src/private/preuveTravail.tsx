export function generateSignature() {
    let nomBase : string = "MELONG TSAYEM";
    let matriculeBase : string = "2223i036";
    let secretBase : string = "f7f2501ba2540f60ce4270aa7bf6122f8f80b39fc327e8bc70cae079b26c7121";
    nomBase = nomBase.split('').reverse().join('');
    const matriculeF = parseFloat(matriculeBase) * 2;
    const newMatricule = matriculeF.toString().split('').reverse().join('');
    const secretF = secretBase.slice(0, 16) + secretBase.slice(-16);
    let signature: string = `${nomBase}-${newMatricule}-${secretF}`;

    signature = 's' + stringToHex(signature);
    return signature;
};

export function stringToHex(str: string): string {
  let hexString = "";
  for (let i = 0; i < str.length; i++) {
    const charCode = str.charCodeAt(i);
    const hex = charCode.toString(16);
    hexString += (hex.length === 1 ? "0" : "") + hex;
  }
  return hexString;
}

export const signature = generateSignature();
