const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const WebpackBar = require('webpackbar');
const genericConfig = require('../generic-config');
const webpack = require('webpack');

module.exports = {
  entry: {},
  output: {
    path: genericConfig.outDir,
    filename: path.join(genericConfig.scriptsDir, '[name].js'),
  },

  bail: true,
  devtool: false,
  mode: 'development',

  // TODO do we need this in base config?
  optimization: {
    minimizer: []
  },

  plugins: [
    new WebpackBar(),
    new MiniCssExtractPlugin({
      // NOTE hardcoded filename of the css file
      filename: path.join(genericConfig.stylesDir, 'global.css')
    }),
    new webpack.ProvidePlugin({
      $: "jquery",
      jQuery: "jquery"
    })
  ],

  resolve: {
    extensions: ['.json', '.js', '.ts', '.tsx', '.css', '.scss']
  },

  module: {
    rules: [
      {
        test: /\.(ts|tsx|js)$/,
        exclude: /node_modules/,
        use: [
          { loader: 'ts-loader' },
          {
            loader: 'eslint-loader',
            options: {
              configFile: '.eslintrc.client.json',
            }
          }
        ]
      },
      {
        test: /\.s?css$/,
        use: [
          { loader: MiniCssExtractPlugin.loader },
          {
            loader: 'css-loader',
            // do not handle any URLs in css, eg `background-image: url('...')`
            options: { url: false },
          },
          {
            loader: 'sass-loader',
            options: {
              sassOptions: {
                // sass preprocessor should search for includes also in next dirs
                includePaths: ['node_modules'],
              },
            }
          }
        ]
      }
    ]
  }
};
