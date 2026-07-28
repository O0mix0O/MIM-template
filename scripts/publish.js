const { getPackageInfo, zipMod } = require("./lib/zipMod");

const { name, version } = getPackageInfo();
const zipFileName = `${name}_${version}.zip`;

zipMod(zipFileName).catch((err) => {
  console.error(err);
  process.exit(1);
});
