import 'bootstrap/js/dist/dropdown'
import feather from 'feather-icons'
import './features/theme'
import './publications'

feather.replace({ 'aria-hidden': 'true' })

const navbar = document.querySelector('.lab-nav')
const mobileButton = navbar.querySelector('[aria-controls="lab-menu"]')
const links = document.getElementById('lab-menu')
const groups = [...links.querySelectorAll('.has-submenu')]
const desktop = matchMedia('(min-width: 1100px)')
let openedByHover = null

function showGroup (active) {
  openedByHover = null
  groups.forEach(group => group.querySelector('button').setAttribute('aria-expanded', String(group === active)))
}
function closeNavigation () {
  showGroup(null)
  mobileButton.setAttribute('aria-expanded', 'false')
  links.classList.remove('is-open')
}
mobileButton.addEventListener('click', () => {
  showGroup(null)
  mobileButton.setAttribute('aria-expanded', String(links.classList.toggle('is-open')))
})
for (const group of groups) {
  const button = group.querySelector('button')
  button.addEventListener('click', event => {
    // A mouse click on the arrow can follow a hover that just opened this menu.
    const keepOpen = event.detail > 0 && openedByHover === group
    showGroup(keepOpen || button.getAttribute('aria-expanded') !== 'true' ? group : null)
  })
  group.addEventListener('pointerenter', event => {
    if (desktop.matches && event.pointerType === 'mouse') {
      showGroup(group)
      openedByHover = group
    }
  })
  group.addEventListener('pointerleave', event => {
    if (desktop.matches && event.pointerType === 'mouse' && !group.querySelector(':focus-visible')) showGroup(null)
  })
  group.addEventListener('focusout', event => {
    if (!group.contains(event.relatedTarget)) button.setAttribute('aria-expanded', 'false')
  })
}
document.addEventListener('click', event => {
  if (!navbar.contains(event.target) || event.target.closest('a')) closeNavigation()
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  const expanded = links.querySelector('button[aria-expanded="true"]')
  if (expanded) {
    showGroup(null)
    expanded.focus()
  } else if (links.classList.contains('is-open')) {
    closeNavigation()
    mobileButton.focus()
  }
})
desktop.addEventListener('change', closeNavigation)
const themeSelector = document.getElementById('themeSelector')
if (themeSelector) themeSelector.setAttribute('aria-label', navbar.querySelector('.lab-tools').dataset.themeLabel)
document.querySelectorAll('#themeMenu [data-scheme]').forEach(link => {
  link.addEventListener('click', event => event.preventDefault())
})

function syncSection () {
  const archive = document.querySelector('[data-archive]')
  let hash = location.hash
  if (archive) {
    const tabs = [...archive.querySelectorAll('a')]
    if (!tabs.some(tab => tab.hash === hash)) hash = '#all'
    document.querySelectorAll('.archive .story').forEach(card => {
      card.hidden = hash !== '#all' && ![card.dataset.category, card.dataset.channel].includes(hash.slice(1))
    })
  }
  document.querySelectorAll('.lab-tabs a').forEach(tab => {
    if (tab.hash === hash) tab.setAttribute('aria-current', 'true')
    else tab.removeAttribute('aria-current')
  })
  document.querySelectorAll('.language-link').forEach(link => { link.hash = hash })
}
syncSection()
window.addEventListener('hashchange', syncSection)
