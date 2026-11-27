// Module resolve hook for Node (tests, tools): maps the browser import-map names to files, the
// same way the games' index.html does:
//   'three'          -> engine/vendor/three/three.module.js
//   'three/addons/…' -> engine/vendor/three/addons/…
//   'engine/…'       -> engine/src/…
import { pathToFileURL, fileURLToPath } from 'node:url';
import { resolve as resolvePath } from 'node:path';

const root = resolvePath(fileURLToPath(new URL('..', import.meta.url)));
const url = (p) => pathToFileURL(resolvePath(root, p)).href;
const three = url('vendor/three/three.module.js');
const addons = url('vendor/three/addons') + '/';
const engine = url('src') + '/';

export async function resolve(specifier, context, next) {
  if (specifier === 'three') return { url: three, shortCircuit: true };
  if (specifier.startsWith('three/addons/')) return { url: addons + specifier.slice('three/addons/'.length), shortCircuit: true };
  if (specifier.startsWith('engine/')) return { url: engine + specifier.slice('engine/'.length), shortCircuit: true };
  return next(specifier, context);
}
