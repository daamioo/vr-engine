/**
 * Loads a game's JSON config set (`files` = names without `.json`, e.g. ['settings', 'lab']).
 * The `source` is injectable so the same loader works in the browser (fetch) and in Node
 * tests / tools (fs).
 */
export class ConfigLoader {
  /**
   * @param {(name:string)=>Promise<object>} source
   * @param {string[]} files
   */
  constructor(source, files) {
    if (!files?.length) throw new Error('ConfigLoader: pass the list of config files to load');
    this.source = source;
    this.files = files;
  }

  static fromUrl(baseUrl, files) {
    return new ConfigLoader(async (name) => {
      const res = await fetch(`${baseUrl}${name}.json`);
      if (!res.ok) throw new Error(`Failed to load ${name}.json (${res.status})`);
      return res.json();
    }, files);
  }

  async loadAll() {
    const entries = await Promise.all(this.files.map(async (n) => [n, await this.source(n)]));
    return Object.fromEntries(entries);
  }
}
