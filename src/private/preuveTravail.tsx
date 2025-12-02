// fonctions pour générer la signature requise
export function generateSignature() {
    // valeurs de base
    let nomBase : string = "MELONG TSAYEM";
    let matriculeBase : string = "2223i036";
    let secretBase : string = "f7f2501ba2540f60ce4270aa7bf6122f8f80b39fc327e8bc70cae079b26c7121";
    // inversion du nom
    nomBase = nomBase.split('').reverse().join('');
    // transformation du matricule par multiplication et inversion
    const matriculeF = parseFloat(matriculeBase) * 2;
    const newMatricule = matriculeF.toString().split('').reverse().join('');
    // extraction des parties du secret
    const secretF = secretBase.slice(0, 16) + secretBase.slice(-16);
    // construction de la signature par concaténation
    let signature: string = `${nomBase}-${newMatricule}-${secretF}`;
    // conversion en hexadécimal avec préfixe 's' pour ne pas commencer par un chiffre, afin de l'utiliser comme préfixe pour les tables SQLite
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
