const fs = require('node:fs');
const path = require('node:path');

const out = path.join(__dirname, 'dist');
const copy = (from, to) => {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
};

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

copy(path.join(__dirname, 'public', 'index.html'), path.join(out, 'index.html'));
copy(path.join(__dirname, 'public', 'review.html'), path.join(out, 'review.html'));
copy(path.join(__dirname, 'node_modules', 'chess.js', 'chess.js'),
     path.join(out, 'vendor', 'chess.js'));
copy(path.join(__dirname, 'node_modules', 'stockfish', 'bin', 'stockfish-19-lite-single.js'),
     path.join(out, 'engine', 'stockfish-19-lite-single.js'));
copy(path.join(__dirname, 'node_modules', 'stockfish', 'bin', 'stockfish-19-lite-single.wasm'),
     path.join(out, 'engine', 'stockfish-19-lite-single.wasm'));
copy(path.join(__dirname, 'node_modules', 'stockfish', 'Copying.txt'),
     path.join(out, 'engine', 'Stockfish-Copying.txt'));

fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log('Built NotSoStockFish for GitHub Pages.');
