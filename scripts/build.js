const fs = require("fs");
const path = require("path");
const { rootDir, getPackageInfo, zipMod } = require("./lib/zipMod");

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const { name, version } = getPackageInfo();
const outputDir = path.join(rootDir, "dist");

function getNextTestNumber() {
  if (!fs.existsSync(outputDir)) {
    return 1;
  }

  const regex = new RegExp(`^${escapeRegExp(name)}_${escapeRegExp(version)}-test-(\\d+)\\.zip$`);
  let maxTestNumber = 0;
  for (const file of fs.readdirSync(outputDir)) {
    const match = file.match(regex);
    if (match) {
      maxTestNumber = Math.max(maxTestNumber, parseInt(match[1], 10));
    }
  }
  return maxTestNumber + 1;
}

const zipFileName = `${name}_${version}-test-${getNextTestNumber()}.zip`;

zipMod(zipFileName).catch((err) => {
  console.error(err);
  process.exit(1);
});
