const fs = require('fs');
const path = require('path');
const rimraf = require('rimraf');

const outDir = path.resolve(process.cwd(), 'dist');
const recursive = true
const scriptsDir = 'scripts';
const stylesDir = 'styles';

const prepareDistDir = () => {
  try {
    rimraf.sync(outDir);
    fs.mkdirSync(path.join(outDir, scriptsDir), {recursive});
    fs.mkdirSync(path.join(outDir, stylesDir), {recursive});
  } catch(error) {
    console.error(`Failed to prepare dist dir due to next error: ${error}`);
  }
};

module.exports = {
  outDir,
  prepareDistDir,
  scriptsDir,
  stylesDir,
};
