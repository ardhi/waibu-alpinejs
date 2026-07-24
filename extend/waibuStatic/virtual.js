async function virtual () {
  const { fromJson } = this.app.bajo
  const { pick } = this.app.lib._
  const virts = [{ prefix: 'alpinejs', root: 'alpinejs:/dist' }]
  const libs = await fromJson(`${this.dir.pkg}/lib/libs.json`, { readFromFile: true }) ?? []
  for (const l of libs) {
    if (this.config.plugins.includes(l.prefix)) virts.push(pick(l, ['prefix', 'root']))
  }
  return virts
}

export default virtual
