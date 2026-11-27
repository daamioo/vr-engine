// node --import ./engine/tools/node-register.mjs <script>
// Lets Node resolve 'three', 'three/addons/…' and 'engine/…' like the browser import map does.
import { register } from 'node:module';
register('./node-hooks.mjs', import.meta.url);
