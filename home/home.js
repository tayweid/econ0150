// The diagram and course links are usable even when the shared reader is offline.
(() => {
  const published = 'https://tayweid.github.io/course-assets/'
  function load(url) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = url
      script.onload = resolve
      script.onerror = reject
      document.head.append(script)
    })
  }

  async function reader(file) {
    if (location.protocol === 'file:') {
      try {
        await load('../tayweid.github.io/course-assets/' + file)
        return
      } catch {
        // A standalone checkout can still use the same reader as the part pages.
      }
    }
    await load(published + file)
  }

  // Illustrative skills from the approved strip. Key by block, not display order.
  const examples = {
    '1.1': ['Choose a bar chart', 'Read category frequencies'],
    '1.2': ['Interpret a histogram', 'Compare boxplots', 'Describe variation'],
    '1.3': ['Plot change over time', 'Compare trends'],
    '1.4': ['Identify the observation', 'Summarize repeated observations'],
    '1.5': ['Reshape a panel', 'Compare units across years'],
    '2.1': ['Read a scatterplot', 'Describe a relationship'],
    '2.2': ['Compare group centers', 'Compare group spread', 'Interpret overlap'],
    '2.3': ['Compare slopes by group', 'Explain a conditional relationship'],
    '3.1': ['Describe a distribution', 'Calculate an expectation'],
    '3.2': ['Describe sampling variation', 'Apply the central limit theorem'],
    '3.3': ['Construct an interval', 'Interpret an interval'],
    '3.4': ['Estimate a mean', 'Test a hypothesis'],
    '4.1': ['Interpret a slope', 'Make a prediction'],
    '4.2': ['Identify the reference group', 'Compare group means'],
    '4.3': ['Read a residual plot', 'Check assumptions'],
    '4.4': ['Identify a trend', 'Describe serial dependence'],
    '5.1': ['Read a group coefficient', 'Compare fitted values'],
    '5.2': ['Estimate group slopes', 'Interpret an interaction'],
    '5.3': ['Hold other factors fixed', 'Compare estimates'],
    '5.4': ['Choose controls', 'Evaluate a causal claim'],
    '6.1': ['Frame a question', 'Choose a method'],
    '6.2': ['Design a figure', 'Present a finding', 'Explain a limitation'],
  }

  const rail = document.querySelector('.rail')
  const strip = document.querySelector('.strip')
  const topic = document.querySelector('#topic')
  const overview = document.querySelector('#overview')
  const lesson = document.querySelector('#lesson')

  // Keep Home usable independently of the course reader and remember the tab across blocks.
  function initTabs() {
    const list = overview.querySelector('[role="tablist"]')
    const tabs = [...list.querySelectorAll('[role="tab"]')]
    function activate(selected) {
      for (const tab of tabs) {
        const active = tab === selected
        tab.setAttribute('aria-selected', String(active))
        tab.tabIndex = active ? 0 : -1
        document.getElementById(tab.getAttribute('aria-controls')).hidden = !active
      }
    }
    for (const [index, tab] of tabs.entries()) {
      tab.addEventListener('click', () => activate(tab))
      tab.addEventListener('keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return
        let next
        switch (event.key) {
          case 'ArrowRight': next = (index + 1) % tabs.length; break
          case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break
          case 'Home': next = 0; break
          case 'End': next = tabs.length - 1; break
          default: return
        }
        event.preventDefault()
        activate(tabs[next])
        tabs[next].focus()
      })
    }
    activate(tabs[0])
    list.hidden = false
  }

  function node(tag, className, text) {
    const el = document.createElement(tag)
    if (className) el.className = className
    if (text) el.textContent = text
    return el
  }

  function link(label, file, className) {
    const a = node('a', className, label)
    a.href = file
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    return a
  }

  const videoUrl = id => 'https://www.youtube.com/watch?v=' + encodeURIComponent(id)

  function files(items = [], video) {
    const group = node('div', 'files')
    if (video) group.append(link('Video ↗', videoUrl(video)))
    for (const item of items) group.append(link(item.label, item.file))
    return group
  }

  function blockButton(id, label, className) {
    const button = node('button', className, label)
    button.dataset.block = id
    return button
  }

  function partStrip(number, blocks) {
    const part = node('div', 'part')
    part.setAttribute('role', 'group')
    part.setAttribute('aria-label', 'Part ' + number)
    part.append(node('span', 'number', number))
    for (const block of blocks) {
      const button = blockButton(block.block, '', 'block')
      button.setAttribute('aria-label', 'Block ' + block.block + ' · ' + block.title)
      button.setAttribute('aria-pressed', 'false')
      const count = examples[block.block]?.length || 1
      button.style.setProperty('--count', count)
      const group = node('span', 'group')
      for (let i = 0; i < count; i++) group.append(node('span', 'square'))
      button.append(group)
      part.append(button)
    }
    return part
  }

  function episodeCard(episode) {
    const card = node('div', 'episode')
    if (episode.video) {
      const video = link('', videoUrl(episode.video), 'image')
      video.setAttribute('aria-label', 'Watch ' + episode.name)
      const image = node('img')
      image.alt = ''
      image.onerror = () => { image.hidden = true }
      image.src = 'https://img.youtube.com/vi/' + encodeURIComponent(episode.video) + '/mqdefault.jpg'
      video.append(image)
      card.append(video)
    }
    const copy = node('div', 'episode-copy')
    copy.append(node('h3', '', episode.name), node('p', '', episode.description), files(episode.links))
    card.append(copy)
    return card
  }

  function showLesson(course, blocks, index) {
    const block = blocks[index]
    const practice = node('div', 'practice')
    practice.append(node('div', 'cap', 'Practice'))
    const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/New_York' })
    for (const step of block.steps || []) {
      const entry = node('div', 'step')
      const where = step.where || CourseSchema.STEP_KINDS[step.kind]
      entry.append(node('h3', '', step.name), node('span', 'cap', where))
      if (step.sub) entry.append(node('p', '', step.sub))
      const mode = CourseSchema.releaseMode(course, 'post', step.kind, step)
      if (CourseSchema.released(mode, step.date, today)) entry.append(files(step.links, step.video))
      practice.append(entry)
    }

    const card = node('div', 'lesson')
    card.append(episodeCard(block.episode), practice)
    const heading = node('h2', '', 'Block ' + block.block + ' | ' + block.title)
    lesson.replaceChildren(heading, node('p', 'intro', block.description), card)
    if (examples[block.block]) {
      const skills = node('div', 'skills')
      skills.append(node('strong', '', 'Example skills'))
      for (const name of examples[block.block]) {
        const skill = node('span')
        skill.append(node('i', 'square'), name)
        skills.append(skill)
      }
      lesson.append(skills)
    }
    const turn = node('div', 'turn')
    const part = block.block.split('.')[0]
    if (index > 0) turn.append(blockButton(blocks[index-1].block, '← Block ' + blocks[index-1].block, 'link'))
    turn.append(link('All of Part ' + part, 'part-' + part + '.html'))
    if (index + 1 < blocks.length) turn.append(blockButton(blocks[index+1].block, 'Block ' + blocks[index+1].block + ' →', 'link'))
    lesson.append(turn)
  }

  async function start() {
    await Promise.all([reader('js-yaml.min.js'), reader('course-schema.js')])
    const { course, errors } = CourseSchema.validate(jsyaml.load(window.COURSE_CONTENT_YAML))
    if (errors.length) throw new Error(errors.join('\n'))
    const blocks = []
    for (const [number, part] of Object.entries(course.parts)) {
      const sections = part.sections.filter(section => section.block)
      blocks.push(...sections)
      rail.append(partStrip(number, sections))
    }
    let current = ''
    function describe(id) {
      const block = blocks.find(b => b.block === id)
      topic.textContent = block ? block.block + ' · ' + block.title : 'Course materials · Fall 2026'
    }
    function select(event) {
      const button = event.target.closest('button[data-block]')
      if (!button) return
      current = button.dataset.block
      const index = blocks.findIndex(b => b.block === current)
      if (index >= 0) showLesson(course, blocks, index)
      overview.hidden = index >= 0
      lesson.hidden = index < 0
      for (const item of strip.querySelectorAll('button')) {
        const active = item.dataset.block === current
        item.setAttribute('aria-pressed', String(active))
        if (active && !button.isConnected) item.focus()
      }
      describe(current)
    }

    strip.addEventListener('click', select)
    lesson.addEventListener('click', select)
    for (const event of ['pointerover', 'focusin']) {
      strip.addEventListener(event, e => describe(e.target.closest('button')?.dataset.block ?? current))
    }
    for (const event of ['pointerleave', 'focusout']) {
      strip.addEventListener(event, () => describe(current))
    }
    describe(current)
    strip.hidden = false
  }

  initTabs()
  start().catch(error => {
    console.error('Course blocks unavailable', error)
    topic.textContent = 'Course blocks unavailable. Reload to try again.'
  })
})()
