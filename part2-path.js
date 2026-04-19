



const path = require("path")

const filePath = "data/user.json";

const absolutePath = path.resolve(filePath);
console.log("chemin absolu:", absolutePath);


const extension = path.extname(filePath);
const baseName = path.basename(filePath);
console.log("nom sans extension:", baseName);
console.log("extension du fichier:", extension);

const dir = path.dirname(filePath);
console.log("le repertoire:", dir);

const backup = path.join(dir, "backup", baseName);
console.log("chemin de backup:", backup);