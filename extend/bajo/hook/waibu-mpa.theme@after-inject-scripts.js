async function waibuMpaThemeAfterInjectScripts ({ items, req }) {
  const { fromJson } = this.app.bajo
  const { filter, isString, map } = this.app.lib._
  const json = await fromJson(`${this.dir.pkg}/lib/libs.json`, { readFromFile: true })
  const all = filter(json, f => this.config.plugins.includes(f.prefix))
  for (const a of all) {
    const scripts = isString(a.scripts) ? [a.scripts] : a.scripts
    items.push(...map(scripts, s => `${this.ns}.virtual:/${a.prefix}${s}`))
  }
  items.push({ src: `${this.ns}.virtual:/alpinejs/cdn.min.js`, defer: true })
  // custom scripts
  /*
  const theme = pick(find(this.app.waibuMpa.themes, { name: req.theme }) ?? {}, ['name', 'framework'])
  if (theme.name === 'bootstrap' || theme.framework === 'bootstrap') {
    items.push('waibuAlpinejs.asset:/js/bootstrap.js')
  }
  */
}

export default waibuMpaThemeAfterInjectScripts
