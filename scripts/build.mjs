import fs from "node:fs";
import path from "node:path";
import * as esbuild from "esbuild";
import * as sass from "sass";
import { transform } from "lightningcss";

var isDev = process.argv.indexOf("--dev") !== -1;
var rootDir = process.cwd();
var srcDir = path.join(rootDir, "src");
var distDir = path.join(rootDir, "dist");

var pkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
var banner = "/*! " + pkg.name + " v" + pkg.version + " */";

// Lightning CSS target versions encoded as (major << 16) | (minor << 8)
var cssTargets = {
  chrome: 41 << 16,
  firefox: 38 << 16,
  safari: 7 << 16,
  ios_saf: 7 << 16,
  edge: 12 << 16,
  ie: 11 << 16
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function buildCSS() {
  var cssOutDir = path.join(distDir, "css");
  ensureDir(cssOutDir);

  var sassResult = sass.compile(path.join(srcDir, "scss", "main.scss"), {
    style: "expanded",
    sourceMap: isDev
  });

  var transformOptions = {
    filename: "app.min.css",
    code: Buffer.from(sassResult.css),
    minify: !isDev,
    sourceMap: isDev,
    targets: cssTargets
  };
  if (isDev && sassResult.sourceMap) {
    transformOptions.inputSourceMap = JSON.stringify(sassResult.sourceMap);
  }
  var cssResult = transform(transformOptions);

  var cssOutput = banner + "\n" + cssResult.code.toString();
  if (isDev && cssResult.map) {
    fs.writeFileSync(path.join(cssOutDir, "app.min.css.map"), cssResult.map);
    cssOutput += "\n/*# sourceMappingURL=app.min.css.map */";
  }

  fs.writeFileSync(path.join(cssOutDir, "app.min.css"), cssOutput);
}

async function buildJS() {
  var jsOutDir = path.join(distDir, "js");
  ensureDir(jsOutDir);

  await esbuild.build({
    entryPoints: [path.join(srcDir, "js", "app.js")],
    bundle: true,
    format: "iife",
    target: ["es5"],
    minify: !isDev,
    drop: isDev ? [] : ["console"],
    sourcemap: isDev,
    legalComments: "none",
    banner: { js: banner },
    outfile: path.join(jsOutDir, "app.min.js")
  });
}

function buildHTML() {
  var html = fs.readFileSync(path.join(srcDir, "index.html"), "utf8");
  if (!isDev) {
    html = html
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/>\s+</g, "><")
      .trim();
  }
  fs.writeFileSync(path.join(distDir, "index.html"), html + "\n");
}

function copyFonts() {
  var fontSrcDir = path.join(srcDir, "fonts", "fonts");
  if (!fs.existsSync(fontSrcDir)) {
    return;
  }
  var fontOutDir = path.join(distDir, "fonts");
  ensureDir(fontOutDir);

  var allowed = /\.(eot|svg|ttf|woff|woff2)$/i;
  fs.readdirSync(fontSrcDir).forEach(function (file) {
    if (allowed.test(file)) {
      fs.copyFileSync(path.join(fontSrcDir, file), path.join(fontOutDir, file));
    }
  });
}

function copyManifest() {
  var manifestSrc = path.join(srcDir, "manifest.webmanifest");
  if (fs.existsSync(manifestSrc)) {
    fs.copyFileSync(manifestSrc, path.join(distDir, "manifest.webmanifest"));
  }
}

async function run() {
  fs.rmSync(distDir, { recursive: true, force: true });
  ensureDir(distDir);

  buildCSS();
  await buildJS();
  buildHTML();
  copyFonts();
  copyManifest();

  console.log("Build completed (" + (isDev ? "dev" : "production") + ") -> dist/");
}

run().catch(function (err) {
  console.error(err);
  process.exit(1);
});
