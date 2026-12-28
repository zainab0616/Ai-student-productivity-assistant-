const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const list = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const SAMPLE = `An operating system is software that manages computer hardware and provides services to programs.
A process is a program in execution with its own memory space.
A thread is the smallest unit of execution inside a process.
Scheduling is the method the operating system uses to decide which process runs next.
Round robin scheduling gives each process a fixed time slice in turn.
Virtual memory is a technique that lets programs use more memory than is physically installed.
Paging divides memory into fixed blocks to reduce fragmentation.
A deadlock happens when processes wait forever for resources held by each other.
A semaphore is a variable used to control access to shared resources.
The kernel is the core part of the operating system that controls hardware.
File systems organize data on storage devices into files and directories.
Interrupts are signals that tell the processor to handle an urgent event.`;

function route() {
  const id = document.getElementById(location.hash.slice(1))?.tagName === 'SECTION' ? location.hash.slice(1) : 'home';
  document.querySelectorAll('section').forEach(s => s.classList.toggle('show', s.id === id));
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + id));
  document.body.classList.toggle('landing', id === 'home');
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
route();

function addSubject() {
  const row = document.createElement('div');
  row.className = 'row';
  row.innerHTML = `<label>Subject<input class="name" maxlength="80"></label>
    <label>Deadline<input class="date" type="date" min="${iso(new Date())}"></label>
    <button type="button" class="plain">Remove</button>`;
  row.querySelector('button').onclick = () => row.remove();
  $('#subjects').append(row);
}
$('#add').onclick = () => $('#subjects').children.length < 10 && addSubject();
addSubject(); addSubject();
document.querySelectorAll('.sample').forEach(b => b.onclick = () => b.form.notes.value = SAMPLE);

// Collect and validate what the student typed
function read(form, feature) {
  if (feature === 'summary' || feature === 'mcq') {
    const notes = form.notes.value.trim();
    if (notes.split(/\s+/).length < 30) throw new Error('Paste at least 30 words of lecture notes.');
    return { notes };
  }
  if (feature === 'outline') {
    const topic = form.topic.value.trim();
    if (topic.length < 5) throw new Error('Enter a topic of at least 5 characters.');
    return { topic };
  }
  const hoursPerWeek = Number(form.hours.value), today = iso(new Date());
  if (!(hoursPerWeek >= 1 && hoursPerWeek <= 80)) throw new Error('Enter between 1 and 80 study hours.');
  const subjects = [...form.querySelectorAll('.row')].map(r => ({
    name: r.querySelector('.name').value.trim(), deadline: r.querySelector('.date').value }));
  if (!subjects.length || subjects.some(s => !s.name || !s.deadline)) throw new Error('Give every subject a name and a deadline, or remove the empty row.');
  if (subjects.some(s => s.deadline < today)) throw new Error('Deadlines cannot be in the past.');
  if (new Set(subjects.map(s => s.name.toLowerCase())).size < subjects.length) throw new Error('Each subject name must be different.');
  const dates = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return iso(d); });
  return { hoursPerWeek, subjects, dates };
}

const SHOW = {
  summary: o => `<h3>Summary</h3><p>${esc(o.overview)}</p><h3>Key concepts</h3>${list(o.concepts)}<h3>Definitions</h3>
    ${o.definitions.map(d => `<p><b>${esc(d.term)}</b>: ${esc(d.meaning)}</p>`).join('') || '<p>No definitions found.</p>'}`,
  mcq: o => o.questions.map((q, i) => `<h3>Question ${i + 1}</h3><p>${esc(q.question)}</p>
    <ol type="A">${q.options.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
    <details><summary>Show answer</summary><p><b>${'ABCD'[q.answer]}. ${esc(q.options[q.answer])}</b><br>${esc(q.explanation)}</p></details>`).join(''),
  planner: (o, input) => `<h3>Your next 7 days</h3><p>${o.sessions.reduce((t, x) => t + x.hours, 0)} of ${esc(input.hoursPerWeek)} hours scheduled. Nothing is planned for a subject after its deadline.</p><table><tr><th>Day</th><th>Study sessions</th></tr>${input.dates.map(d => `<tr>
    <td>${new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</td>
    <td>${o.sessions.filter(s => s.date === d).map(s => `<b>${esc(s.subject)}</b> (${esc(s.hours)} h): ${esc(s.task)}`).join('<br>') || 'Free'}</td></tr>`).join('')}</table>`,
  outline: o => `<h3>${esc(o.title)}</h3><h4>Introduction</h4>${list(o.introduction)}
    ${o.sections.map(s => `<h4>${esc(s.heading)}</h4>${list(s.subheadings)}`).join('')}<h4>Conclusion</h4>${list(o.conclusion)}`
};

document.querySelectorAll('form').forEach(form => form.onsubmit = e => {
  e.preventDefault();
  const feature = form.dataset.feature, out = form.nextElementSibling;
  try {
    const input = read(form, feature);
    const result = DEMO[feature](input);
    const label = 'Demo Mode: simulated by simple rules, not AI.' + (feature === 'outline' ? ' This is a general template.' : '');
    out.innerHTML = `<p class="note">${label}</p>` + SHOW[feature](result, input);
  } catch (err) {
    out.innerHTML = `<p class="error">${esc(err.message)}</p>`;
  }
});
