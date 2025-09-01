const config = require('./webpack.base.config');

config.mode = 'development';
// https://webpack.js.org/loaders/eslint-loader/#emitwarning
config.module.rules[0].use[1].options.emitWarning = true;
config.module.rules[0].use[1].options.emitError = false;

module.exports = config;
