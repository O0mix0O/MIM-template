const fs = require("fs");
const path = require("path");
const archiver = require("archiver");

const rootDir = path.resolve(__dirname, "..", "..");

function getPackageInfo() {
  const packageJsonPath = path.join(rootDir, "package.json");
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf-8"));
  return { name: packageJson.name, version: packageJson.version };
}

function zipMod(zipFileName) {
  const outputDir = path.join(rootDir, "dist");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputFilePath = path.join(outputDir, zipFileName);
  const output = fs.createWriteStream(outputFilePath);
  const archive = archiver("zip", { zlib: { level: 9 } });

  return new Promise((resolve, reject) => {
    output.on("close", () => {
      console.log(`Created zip file: ${outputFilePath} (${archive.pointer()} bytes)`);
      resolve(outputFilePath);
    });

    archive.on("error", reject);

    archive.pipe(output);
    archive.directory(path.join(rootDir, "src"), false);
    archive.finalize();
  });
}

module.exports = { rootDir, getPackageInfo, zipMod };
