import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/server.ts"],
  outDir: "dist",
  target: "node20",
  format: ["cjs"],
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: false,
  dts: false
});

/*
| opção     | função          |
| --------- | --------------- |
| entry     | arquivo entrada |
| outDir    | pasta saída     |
| target    | versão node     |
| format    | commonjs        |
| clean     | limpa dist      |
| sourcemap | debug           |
| minify    | reduzir tamanho |
*/
