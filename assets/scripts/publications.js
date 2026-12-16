// Filter the server-rendered bibliography. Sharing the page URL keeps the selection.
function setupPublications (form) {
  const output = form.querySelector('output')
  const tags = [...form.querySelectorAll('input[name="tag"]')]
  const groups = form.querySelectorAll('.paper-year')
  const params = new URLSearchParams(location.search)
  for (const select of form.querySelectorAll('select')) {
    const value = params.get(select.name)
    if (value && [...select.options].some(option => option.value === value)) select.value = value
  }
  if (params.get('collection') === 'featured') form.elements.collection.value = 'featured'
  for (const tag of tags) tag.checked = params.getAll('tag').includes(tag.value)

  function update () {
    const filters = new FormData(form)
    const year = filters.get('year')
    const journal = filters.get('journal')
    const author = filters.get('author')
    const featured = filters.get('collection') === 'featured'
    const topics = filters.getAll('tag')
    let total = 0

    for (const group of groups) {
      const before = total
      const matchesYear = year === 'before-2026'
        ? Number(group.dataset.year) < 2026
        : !year || group.dataset.year === year
      for (const row of group.querySelectorAll('.paper-row')) {
        const names = [...row.querySelectorAll('.paper-authors span')]
        const buttons = [...row.querySelectorAll('[data-tag]')]
        const matches = matchesYear &&
          (!journal || row.dataset.journal === journal) &&
          (!author || names.some(name => name.textContent === author)) &&
          (!featured || row.dataset.featured === 'true') &&
          topics.every(topic => buttons.some(button => button.dataset.tag === topic))
        row.hidden = !matches
        if (!matches) continue
        total++
        for (const name of names) name.classList.toggle('matched', name.textContent === author)
        for (const button of buttons) button.setAttribute('aria-pressed', topics.includes(button.dataset.tag))
      }
      group.hidden = total === before
    }
    form.querySelector('.paper-empty').hidden = total > 0
    output.textContent = total === 1 ? output.dataset.singular : output.dataset.count.replace('%d', total)

    const url = new URL(location.href)
    for (const key of ['collection', 'year', 'journal', 'author', 'tag']) url.searchParams.delete(key)
    for (const [key, value] of filters) {
      if (value && !(key === 'collection' && value === 'all')) url.searchParams.append(key, value)
    }
    if (location.href !== url.href) history.replaceState(history.state, '', url)
    for (const link of document.querySelectorAll('.language-link')) link.search = url.search
  }

  for (const button of form.querySelectorAll('[data-tag]')) {
    const input = tags.find(tag => tag.value === button.dataset.tag)
    button.disabled = false
    button.addEventListener('click', () => {
      input.checked = !input.checked
      update()
    })
  }
  form.addEventListener('change', update)
  form.addEventListener('reset', () => requestAnimationFrame(update))
  form.querySelector('.paper-controls').hidden = false
  form.querySelector('.paper-sidebar').hidden = false
  form.classList.add('interactive')
  update()
}

document.querySelectorAll('.paper-browser').forEach(setupPublications)
