import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import babel from "@rollup/plugin-babel";
import copy from "rollup-plugin-copy";

export default {
  input: "src/main.ts",
  output: {
    file: "dist/bundle.js",
    format: "iife",
    sourcemap: false,
    strict: false,
  },
  plugins: [
    resolve({ extensions: [".mjs", ".js", ".json", ".node", ".ts"] }),
    commonjs(),
    babel({
      babelHelpers: "bundled",
      extensions: [".js", ".ts", ".tsx"],
    }),
  ],
};
