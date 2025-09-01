const genericConfig = require('./generic-config');

genericConfig.prepareDistDir();

module.exports = [
  // we need to expand it as it itself produces few configurations
  require('./admin/webpack.prod.config'),
  require('./webpack.new.config')
];
