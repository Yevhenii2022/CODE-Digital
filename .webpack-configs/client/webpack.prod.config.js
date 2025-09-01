const webpackConfig = require('./webpack.base.config');

webpackConfig.mode = 'production';
webpackConfig.stats = 'minimal';

webpackConfig.module.rules[0].use[1].options.emitError = true;
webpackConfig.module.rules[0].use[1].options.failOnError = true;

module.exports = webpackConfig;
