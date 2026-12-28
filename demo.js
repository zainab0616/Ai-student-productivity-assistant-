// DEMO MODE: simple rules that run in your browser. This is NOT artificial intelligence.
const STOP = new Set('about after also because before being between could every first from have into many more most other should some such than that their them then there these they this those through under when where which while will with would your using used uses called known'.split(' '));
const sentencesOf = t => t.split(/(?<=[.!?])\s+|\n+/).map(s => s.trim()).filter(s => s.split(/\s+/).length >= 6);
const wordsOf = s => (s.toLowerCase().match(/[a-z][a-z-]{3,}/g) || []).filter(w => !STOP.has(w));

function counts(text) {
  const c = {};
  wordsOf(text).forEach(w => c[w] = (c[w] || 0) + 1);
  return c;
}

const DEMO = {
  summary({ notes }) {
    const s = sentencesOf(notes), c = counts(notes);
    if (s.length < 3) throw new Error('Demo mode needs at least 3 full sentences.');
    const score = x => wordsOf(x).reduce((t, w) => t + c[w], 0) / (wordsOf(x).length || 1);
    const top = [...s].sort((a, b) => score(b) - score(a)).slice(0, 4);
    return {
      overview: s.filter(x => top.includes(x)).join(' '),
      concepts: Object.keys(c).sort((a, b) => c[b] - c[a]).slice(0, 6),
      definitions: s.map(x => x.match(/^(?:An? |The )?([\w -]{3,40}?) (?:is|are|means|refers to) (.+)$/i))
        .filter(m => m && !/^(it|this|these|there)$/i.test(m[1])).map(m => ({ term: m[1], meaning: m[2] }))
    };
  },
  mcq({ notes }) {
    const s = sentencesOf(notes), c = counts(notes);
    const terms = Object.keys(c).filter(w => w.length > 4).sort((a, b) => c[b] - c[a]);
    const questions = [];
    for (let i = 0; i < s.length * 4 && questions.length < 10 && terms.length >= 4; i++) {
      const line = s[i % s.length];
      const word = terms.filter(t => wordsOf(line).includes(t))[Math.floor(i / s.length)];
      if (!word) continue;
      const others = terms.filter(t => !wordsOf(line).includes(t)).sort(() => Math.random() - .5).slice(0, 3);
      if (others.length < 3) continue;
      const answer = Math.floor(Math.random() * 4);
      others.splice(answer, 0, word);
      questions.push({
        question: 'Fill in the blank: ' + line.replace(new RegExp(`\\b${word}\\b`, 'gi'), '_____'),
        options: others, answer, explanation: 'Your notes say: ' + line
      });
    }
    if (questions.length < 10) throw new Error('Demo mode needs more detailed notes to make 10 questions. Try the sample notes.');
    return { questions };
  },
  planner({ hoursPerWeek, subjects, dates }) {
    const total = Math.floor(hoursPerWeek * 2), given = {}, sessions = []; // half-hour blocks
    const days = d => (new Date(d) - new Date(dates[0])) / 86400000;
    dates.forEach((date, i) => {
      const today = {};
      let blocks = Math.floor((i + 1) * total / 7) - Math.floor(i * total / 7);
      while (blocks-- > 0) {
        const weight = s => 1 / (days(s.deadline) + 1) / ((given[s.name] || 0) + 1);
        const best = subjects.filter(s => s.deadline >= date).sort((a, b) => weight(b) - weight(a))[0];
        if (!best) break;
        given[best.name] = (given[best.name] || 0) + 1;
        today[best.name] = (today[best.name] || 0) + .5;
      }
      for (const [subject, hours] of Object.entries(today))
        sessions.push({ date, subject, hours, task: 'Review notes, then practise questions' });
    });
    return { sessions };
  },
  outline({ topic }) {
    return {
      title: topic,
      introduction: [`Background to ${topic}`, 'Your main argument or research question', 'What the assignment covers'],
      sections: [
        { heading: 'Key ideas', subheadings: ['Important terms', 'Relevant theory'] },
        { heading: 'Analysis', subheadings: ['Main arguments and evidence', 'A real example'] },
        { heading: 'Evaluation', subheadings: ['Strengths and limitations', 'Other viewpoints'] }
      ],
      conclusion: ['Answer the research question', 'Summarize the findings', 'Suggest next steps']
    };
  }
};
