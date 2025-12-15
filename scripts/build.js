const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

async function build() {
  console.log('Building...');
  
  // 1. Bundle TypeScript
  const bundle = await esbuild.build({
    entryPoints: ['src/main.ts'],
    bundle: true,
    write: false,
    minify: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2020',
  });
  
  const jsCode = bundle.outputFiles[0].text;
  
  // 2. Read CSS
  const cssCode = fs.readFileSync('src/style.css', 'utf-8');
  
  // 3. Read Template
  let template = fs.readFileSync('src/template.svg', 'utf-8');
  
  // 4. Inject Assets
  // Wrap JS in CDATA to prevent XML parsing errors
  const wrappedJs = `<![CDATA[
    ${jsCode}
  ]]>`;
  
  const wrappedCss = `<![CDATA[
    ${cssCode}
  ]]>`;

  const output = template
    .replace('<!-- INJECT_CSS -->', wrappedCss)
    .replace('<!-- INJECT_JS -->', wrappedJs);
    
  // 5. Write Output
  if (!fs.existsSync('dist')) {
    fs.mkdirSync('dist');
  }
  
  fs.writeFileSync('dist/game.svg', output);
  console.log('Build complete: dist/game.svg');
}

build().catch(err => {
  console.error(err);
  process.exit(1);
});
