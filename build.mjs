import * as esbuild from 'esbuild';
const watch = process.argv.includes('--watch');
const opts = {
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  outfile: 'dist/app.js',
  minify: !watch,
  sourcemap: watch,
  target: ['es2020'],
  logLevel: 'info',
};
if (watch) { const ctx = await esbuild.context(opts); await ctx.watch(); }
else {
  await esbuild.build(opts);
  // 1ファイル版（メール・共有フォルダで配布しやすい）
  const fs = await import('node:fs');
  const js = fs.readFileSync('dist/app.js', 'utf8').replace(/<\/script/gi, '<\\/script');
  const css = fs.readFileSync('style.css', 'utf8');
  const html = fs.readFileSync('index.html', 'utf8')
    .replace('<link rel="stylesheet" href="style.css">', () => `<style>\n${css}\n</style>`)
    .replace('<script src="dist/app.js"></script>', () => `<script>\n${js}\n</script>`);
  fs.writeFileSync('dist/plc-train.html', html);
  console.log('  dist/plc-train.html', (html.length / 1024).toFixed(0) + 'kb');
}
