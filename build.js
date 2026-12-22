const fs = require("node:fs");
const path = require("node:path");

const dist = path.join(__dirname, "dist");
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

const builtAt = new Date().toISOString();
const artifact = {
  name: "hello-pack",
  version: "1.0.0",
  builtAt,
  files: ["index.html", "build.json"],
};

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>hello-pack</title>
  <style>
    body { font-family: sans-serif; max-width: 640px; margin: 48px auto; line-height: 1.6; }
    code { background: #f4f1ea; padding: 2px 6px; }
  </style>
</head>
<body>
  <h1>hello-pack 已打包并启动</h1>
  <p>这个页面来自 CI 打包后的 <code>dist/index.html</code>。</p>
  <p>打包时间：${builtAt}</p>
  <p>产物：<code>dist/index.html</code>、<code>dist/build.json</code></p>
</body>
</html>
`;

fs.writeFileSync(path.join(dist, "index.html"), html);
fs.writeFileSync(path.join(dist, "build.json"), JSON.stringify(artifact, null, 2));
console.log("packaged", artifact.files.join(", "));
console.log("builtAt", builtAt);
