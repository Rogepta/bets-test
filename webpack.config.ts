import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import CssMinimizerPlugin from 'css-minimizer-webpack-plugin';
import ImageMinimizerPlugin from 'image-minimizer-webpack-plugin';
import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer';
import CopyWebpackPlugin from 'copy-webpack-plugin';
import Dotenv from 'dotenv-webpack';
import { fileURLToPath } from 'node:url';
import webpack from 'webpack';
import dotenv from 'dotenv';
import path from 'path';
import 'webpack-dev-server';

type Mode = webpack.Configuration['mode'];

dotenv.config();

const modeIndex = process.argv.findIndex((value) => value === '--mode');
const modeFromArgv = modeIndex !== -1 ? process.argv[modeIndex + 1] : '';
let mode: Mode = 'development';

if (modeFromArgv === 'production') {
  mode = 'production';
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const development = mode === 'development';

const config: webpack.Configuration = {
  mode,
  watchOptions: {
    ignored: '/node_modules/'
  },
  entry: path.resolve(__dirname, 'src', 'app', 'main.tsx'),
  target: 'web',
  devServer: {
    hot: true,
    port: 3000,
    historyApiFallback: true,
    proxy: [
      {
        context: ['/api'],
        target: process.env.API_BASE_URL,
        changeOrigin: true,
        secure: true,
        pathRewrite: { '^/api': '' }
      }
    ]
  },
  plugins: [
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(mode)
    }),
    new Dotenv(),
    ...(!development
      ? [
          new BundleAnalyzerPlugin({
            analyzerMode: 'static',
            reportFilename: path.resolve(__dirname, 'reports/report.html'),
            generateStatsFile: true,
            statsFilename: path.resolve(__dirname, 'reports/stats.json')
          })
        ]
      : []),
    new HtmlWebpackPlugin({
      template: './public/index.html'
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: 'public',
          to: '.',
          globOptions: { ignore: ['**/index.html'] }
        }
      ]
    }),
    ...(!development
      ? [
          new MiniCssExtractPlugin({
            filename: '[name].[contenthash].css'
          })
        ]
      : [])
  ],
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: path.resolve(__dirname, 'node_modules')
      },
      {
        test: /\.css$/i,
        use: [
          development ? 'style-loader' : MiniCssExtractPlugin.loader,
          'css-loader'
        ]
      },
      {
        test: /\.s[ac]ss$/i,
        use: [
          development ? 'style-loader' : MiniCssExtractPlugin.loader,
          'css-loader',
          'postcss-loader',
          'sass-loader'
        ]
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource'
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: 'asset/resource'
      }
    ]
  },
  optimization: {
    splitChunks: {
      chunks: 'all'
    },
    runtimeChunk: 'single',
    minimizer: [
      new CssMinimizerPlugin(),
      new ImageMinimizerPlugin({
        minimizer: {
          implementation:
            ImageMinimizerPlugin.imageminMinify as ImageMinimizerPlugin.TransformerFunction<unknown>,
          options: {
            plugins: [
              ['gifsicle', { interlaced: true }],
              ['jpegtran', { progressive: true }],
              ['optipng', { optimizationLevel: 5 }],
              [
                'svgo',
                {
                  plugins: [
                    {
                      name: 'preset-default',
                      params: {
                        overrides: {
                          cleanupIds: false,
                          inlineStyles: {
                            onlyMatchedOnce: false
                          }
                        }
                      }
                    }
                  ]
                }
              ]
            ]
          }
        }
      })
    ]
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: development ? '[name].js' : '[name].[contenthash].js',
    publicPath: '/',
    clean: true
  },
  cache: {
    type: 'filesystem'
  },
  devtool: development ? 'eval' : 'source-map',
  resolve: {
    tsconfig: true,
    extensions: ['.ts', '.tsx', '.js']
  }
};

export default config;
