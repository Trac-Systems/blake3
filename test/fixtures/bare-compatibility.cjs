let usedAsyncInstantiation = false;
const instantiate = WebAssembly.instantiate;

WebAssembly.instantiate = (...args) => {
  usedAsyncInstantiation = true;
  return instantiate(...args);
};

const { blake3 } = require('../../dist/wasm/blake3.js');

blake3(new Uint8Array(0))
  .then((digest) => {
    if (usedAsyncInstantiation) throw new Error('CommonJS WASM initialization must be synchronous');
    console.log(Buffer.from(digest).toString('hex'));
  })
  .catch((error) => {
    console.error(error);
    Bare.exitCode = 1;
  });
