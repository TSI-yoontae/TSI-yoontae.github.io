const rates = [
  ['Qwen3-30B-A3B-Instruct-2507', [34, 23, 0], [18, 16, 15]],
  ['Gemini-2.5-Flash-Lite', [34, 21, 0], [37, 30, 29]],
  ['Qwen3-235B-A22B-2507', [28, 8, 1], [45, 42, 41]],
  ['GPT-4.1-mini', [46, 29, 0], [38, 36, 34]],
  ['Claude Haiku 4.5', [48, 21, 1], [53, 49, 48]],
  ['DeepSeek-V3.2', [43, 19, 0], [40, 37, 37]],
  ['DeepSeek-V4.1-Flash-1017', [41, 29, 0], [56, 53, 53]],
  ['DeepSeek-V4-Pro-0813', [50, 15, 0], [39, 37, 36]]
]

const directions = ['North', 'East', 'South']
const observed = [8, 8, 3]
const bits = [1, 2, 4]
const domains = option => [[1, 3, 8], [1, 3, 8], [option, 3, 8].sort((a, b) => a - b)]

function verify(option, mask) {
  const [north, east, south] = domains(option)
  const scenarios = []
  for (const n of north) for (const e of east) for (const s of south) {
    const values = [n, e, s]
    const changed = bits.reduce((sum, bit, i) => sum + (values[i] === observed[i] ? 0 : bit), 0)
    scenarios.push({ wait: Math.max(...values), changed })
  }
  const compatible = scenarios.filter(row => !(mask & row.changed))
  const maxima = [...new Set(compatible.map(row => row.wait))].sort((a, b) => a - b)
  const alternatives = scenarios.filter(row => row.wait !== Math.max(...observed))
  const suffices = set => alternatives.every(row => set & row.changed)
  const removable = set => bits.filter(bit => (set & bit) && suffices(set ^ bit))
  const proofs = Array.from({length: 8}, (_, i) => i).filter(i => suffices(i) && !removable(i).length)
  const redundant = removable(mask)
  const status = !suffices(mask) ? 'insufficient' : redundant.length ? 'redundant' : 'minimal'
  return { maxima, count: compatible.length, status, proofs, redundant }
}

const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const versions = all('[data-option]')
const choices = all('[data-bit]')
const strategies = all('[data-method]')
let option = 1
let selection = 1
let strategy = ''

function chooseRecords(method, value) {
  if (method === 'trace') return 7
  if (method === 'single') {
    return domains(value).reduce((set, times, i) => {
      const pivotal = times.some(time => Math.max(...observed.map((x, j) => j === i ? time : x)) !== Math.max(...observed))
      return pivotal ? set | bits[i] : set
    }, 0)
  }
  if (method === 'certify') {
    const size = mask => bits.filter(bit => mask & bit).length
    const names = mask => directions.filter((_, i) => bits[i] & mask).sort().join()
    return verify(value, 0).proofs.sort((a, b) => size(a) - size(b) || names(a).localeCompare(names(b)))[0]
  }
  return selection
}

function explain(status, redundant) {
  const high = selection & 1 ? 'North' : 'East'
  if (status === 'minimal') {
    return option === 9
      ? `${high} establishes 8 s. South at 3 s rules out 9 s. Removing either record leaves another wait possible.`
      : `${high} arrived at 8 s and no signal can take longer. That one record proves the wait.`
  }
  if (status === 'redundant') {
    if (redundant.length === 3) return 'North or East alone proves 8 s. Remove South and one of the two tied signals.'
    if (redundant.length === 2) return `You can drop either North or East. ${option === 9 ? 'Keep South to rule out 9 s.' : 'One 8-second arrival is enough.'}`
    return `${high} alone proves 8 s. You can drop South because none of its possible times exceed 8 s.`
  }
  if (!selection) return 'All three signals could have arrived at 3 s. Cite North or East to show that at least one took 8 s.'
  if (selection === 4) return 'North and East could both have arrived at 3 s. Cite one of them to show that the wait reached 8 s.'
  return 'South could have taken 9 s. Cite its recorded arrival at 3 s to rule out that longer wait.'
}

const position = time => `${(time - 1) * 12.5}%`
$('#ticks').innerHTML = Array.from({length: 9}, (_, i) =>
  `<span style="left:${position(i + 1)}">${i + 1}${i === 8 ? 's' : ''}</span>`).join('')

function renderDemo() {
  const times = domains(option)
  selection = chooseRecords(strategy, option)
  strategies.forEach(button => button.setAttribute('aria-pressed', button.dataset.method === strategy))
  versions.forEach(button => button.setAttribute('aria-pressed', +button.dataset.option === option))
  choices.forEach((button, i) => {
    button.setAttribute('aria-pressed', Boolean(selection & bits[i]))
    button.setAttribute('aria-label', `Cite ${directions[i]}, observed ${observed[i]} seconds. Possible times ${times[i].join(', ')} seconds.`)
    button.querySelector('.track').innerHTML = times[i].map(time => {
      const kind = time === observed[i] ? 'observed' : i === 2 && time === option && option !== 1 ? 'edited' : ''
      return `<i class="point ${kind}" style="left:${position(time)}"></i>`
    }).join('')
  })
  const {maxima, status, count, redundant} = verify(option, selection)
  $('#waits').innerHTML = maxima.map(t => `<span class="${t === 8 ? 'actual' : ''}">${t} s</span>`).join('<i>or</i>')
  $('.verdict').dataset.state = status
  $('#status').textContent = {insufficient: 'Missing evidence', minimal: 'Minimal proof', redundant: 'Redundant evidence'}[status]
  $('.compact-result').textContent = $('#status').textContent + ' · ' + maxima.map(t => t + ' s').join(' or ')
  $('.compact-result').dataset.state = status
  $('#reason').textContent = explain(status, redundant)
  $('#check-count').textContent = `${count} compatible ${count === 1 ? 'combination' : 'combinations'} checked`
  $('#solve span').textContent = status === 'minimal' ? 'Show the other proof' : 'Show a shortest proof'
  const methodHint = {
    trace: '<strong>Trace</strong> cites all three records used to calculate the maximum. A reader can drop at least one of them.',
    single: option === 9
      ? '<strong>Single</strong> changes one arrival at a time. Only South can change the answer on its own, so it misses the need to cite one of the tied signals.'
      : '<strong>Single</strong> changes one arrival at a time. Neither tied signal can lower the maximum alone, so it selects no records.',
    certify: option === 9
      ? '<strong>Certify</strong> blocks both ways to change the answer. East prevents a shorter wait and South rules out a longer one.'
      : '<strong>Certify</strong> checks changes together. North and East would both need to change to lower the wait. Citing one blocks every such case.'
  }
  $('#hint').innerHTML = methodHint[strategy] || ({
    1: '<strong>Try the active edit.</strong> Change South’s 1-second option to 9 seconds. Can a reader still verify the wait from North alone?',
    7: '<strong>Control.</strong> South could take 7 seconds instead of 1. Its actual time stays at 3 seconds, and neither proof changes.',
    9: '<strong>Active edit.</strong> Only a possible delay changed. The beacon still waited 8 seconds, but a reader now needs to check South too.'
  })[option]
}

versions.forEach(button => button.addEventListener('click', () => {
  option = +button.dataset.option
  renderDemo()
}))
choices.forEach(button => button.addEventListener('click', () => {
  strategy = ''
  selection ^= +button.dataset.bit
  renderDemo()
}))
strategies.forEach(button => button.addEventListener('click', () => {
  strategy = strategy === button.dataset.method ? '' : button.dataset.method
  renderDemo()
}))
$('#reset').addEventListener('click', () => {
  strategy = ''
  option = selection = 1
  renderDemo()
})
$('#solve').addEventListener('click', () => {
  strategy = ''
  const {proofs} = verify(option, selection)
  const overlap = proof => bits.filter(bit => bit & proof & selection).length
  selection = proofs.filter(p => p !== selection).sort((a, b) => overlap(b) - overlap(a))[0]
  renderDemo()
})
renderDemo()
$('.experiment').hidden = false

const select = $('#model')
rates.forEach(([name], i) => select.add(new Option(name, i)))
const criteria = ['Correct answer', 'Correct answer + sufficient evidence', 'Correct answer + minimal evidence']
const formats = new Intl.NumberFormat('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2, roundingMode: 'halfEven'})
function renderChart() {
  const rows = +select.value === -1 ? rates : [rates[+select.value]]
  const total = 96 * rows.length
  const totals = [1, 2].map(method => criteria.map((_, metric) =>
    rows.reduce((sum, row) => sum + row[method][metric], 0)))
  $('#sample').textContent = `${total} trials · ${rows.length === 1 ? '1 model' : '8 models'} × 96 groups`
  $('#chart').innerHTML = criteria.map((title, i) => {
    const bars = totals.map((counts, j) => {
      const n = counts[i]
      const pct = n * 100 / total
      const method = j ? 'Certify' : 'Direct'
      return `<div class="bar-row">
        <span>${method}</span><div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div>
        <b>${formats.format(pct)}%</b><small>${n} / ${total}</small></div>`
    }).join('')
    return `<div class="metric"><h4>${title}</h4>${bars}</div>`
  }).join('')
  const [direct, certify] = totals
  $('#breakdown').innerHTML = `Of <strong>${direct[0]}</strong> trials where Direct answered correctly throughout, <strong>${direct[0] - direct[1]}</strong> left another answer possible and <strong>${direct[1] - direct[2]}</strong> included unnecessary evidence despite being sufficient. Direct passed all checks in <strong>${direct[2]} of ${direct[0]}</strong> trials with correct answers. Certify did so in <strong>${certify[2]} of ${certify[0]}</strong>.`
}
select.addEventListener('change', renderChart)
renderChart()
$('.comparison').hidden = false

const nav = all('nav a')
const sections = nav.map(a => $(a.hash))
function highlightSection() {
  const last = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2
  const active = last ? sections.length - 1 : sections.reduce((index, section, i) =>
    section.getBoundingClientRect().top <= window.innerHeight * 0.32 ? i : index, 0)
  nav.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', highlightSection, {passive: true})
window.addEventListener('resize', highlightSection)
highlightSection()
