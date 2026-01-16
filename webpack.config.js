const path = require("path");
const webpack = require("webpack");

module.exports = {
  mode: "development",
  devtool: "source-map",
  entry: {
    popup: path.resolve(__dirname, "src/popup/app.tsx"),
    background: path.resolve(__dirname, "src/background/index.ts"),
    injected: path.resolve(__dirname, "src/injected/index.ts"),
    panel: path.resolve(__dirname, "src/panel/app.tsx"),
    content: path.resolve(__dirname, "src/content/index.ts"),
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "[name]/index.js",
  },
  resolve: {
    extensions: [".ts", ".tsx", ".js"],
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        oneOf: [
          {
            include: /node_modules/,
            use: ["style-loader", "css-loader"],
          },
          {
            exclude: /node_modules/,
            use: ["style-loader", "css-loader", "postcss-loader"],
          },
        ],
      },
    ],
  },
  plugins: [
    new webpack.DefinePlugin({
      __APP_VERSION__: JSON.stringify(require("./package.json").version),
      "process.env.NODE_ENV": JSON.stringify(
        process.env.NODE_ENV || "development"
      ),
    }),
  ],
};
