// Four readers, each knowing only their own sheet, speak the moment they hear their cue.
// Does the play that comes out match the play that was written?
import { before, after, part, rule } from './play.mjs'
const names = ['WYN', 'ROBIN', 'KIT', 'LOU']
const norm = s => s.toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean)
const ends = (heard, cue) => cue.length && cue.every((w, i) => heard[heard.length - cue.length + i] === w)

function perform(scenes, memory) {
  const sheet = Object.fromEntries(names.map(n => [n, part(n, scenes)]))
  const at = Object.fromEntries(names.map(n => [n, 0]))
  const said = [], cuts = []
  const take = n => ({ n, say: sheet[n][at[n]++].say })
  const special = () => names.filter(n => sheet[n][at[n]]?.cue.startsWith('('))
  let now = special().slice(0, 1).map(take)
  while (now.length && said.length < 500) {
    let next = [], spoken = []
    if (now.length > 1) {
      spoken = now.map(l => [l.n, l.say])
      next = special().map(take)
    } else {
      const [{ n, say }] = now, all = say.split(/\s+/), heard = []
      for (let i = 0; i < all.length && !next.length; i++) {
        heard.push(...norm(all[i]))
        for (const m of names) {
          if (m === n) continue
          const l = sheet[m][at[m]]
          if (m === rule.who && ends(heard, norm(rule.hear))) next.push({ n: m, say: rule.say })
          else if (l && !l.cue.startsWith('(') && ends(heard, norm(l.cue).slice(-memory))) next.push(take(m))
        }
        if (next.length && i < all.length - 1) cuts.push(`${next.map(x => x.n)} cut in on ${n}: "${all.slice(0, i + 1).join(' ')}"`)
        if (next.length || i === all.length - 1) spoken = [[n, all.slice(0, i + 1).join(' ')]]
      }
    }
    said.push(spoken); now = next
  }
  return { said, cuts, left: names.filter(n => at[n] < sheet[n].length) }
}

let bad = 0
for (const memory of [9, 3, 2, 1]) for (const [name, scenes] of Object.entries({ before, after })) {
  const { said, cuts, left } = perform(scenes, memory)
  const flat = g => g.map(([n, s]) => n + ': ' + s).sort().join(' | ')
  let i = scenes.findIndex((g, i) => !said[i] || flat(g) !== flat(said[i]))
  if (i < 0 && said.length > scenes.length) i = scenes.length
  console.log(`${name}, listening for the last ${memory} words: ${i < 0 && !left.length ? 'word for word' : 'goes wrong at ' + i + '\n  should be ' + (scenes[i] ? flat(scenes[i]) : 'over') + '\n  was       ' + (said[i] ? flat(said[i]) : 'silence')}`)
  cuts.forEach(c => console.log('  ' + c))
  if (i >= 0 && memory >= 3) bad = 1
}
const count = [...before, ...after].flat()
console.log(count.length, 'speeches,', count.reduce((a, l) => a + l[1].split(/\s+/).length, 0), 'words;', names.map(n => n + ' ' + count.filter(l => l[0] === n).length).join(', '))
process.exit(bad)
