const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const WebpackBar = require('webpackbar');
const WpDepsExtractPlugin = require('@wordpress/dependency-extraction-webpack-plugin');
const genericConfig = require('../generic-config');

module.exports = {
  entry: path.join(process.cwd(), 'src/gutenberg/editor/index.js'),
  output: {
    path: genericConfig.outDir,
    filename: path.join(genericConfig.scriptsDir, 'editor.js'),
  },

  bail: true,
  devtool: false,

  // TODO do we need this in base config?
  optimization: {
    minimizer: []
  },

  plugins: [
    new WebpackBar(),
    // extraction of css from js into separate files
    new MiniCssExtractPlugin({
      filename: path.join(genericConfig.stylesDir, 'admin.css')
    }),
    // https://github.com/WordPress/gutenberg/issues/18949 , https://git.io/JJxOg
    // may conflict with `externals` prop of webpack's config. read its readme
    new WpDepsExtractPlugin()
  ],

  resolve: {
    extensions: ['.json', '.js', '.jsx', '.css', '.scss']
  },

  module: {
    rules: [
      {
        test: /\.(jsx|js)$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'babel-loader',
            query: {
              cacheDirectory: true,
              presets: ['@babel/preset-react', '@babel/preset-env']
            }
          },
          {
            loader: 'eslint-loader',
            options: {
              configFile: '.eslintrc.admin.json',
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
