const genericConfig = require('./generic-config');

genericConfig.prepareDistDir();

module.exports = [
  require('./admin/webpack.dev.config'),
  require('./webpack.new.config')
];
