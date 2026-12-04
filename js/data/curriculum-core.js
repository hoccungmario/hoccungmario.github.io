/* Khung dữ liệu chương trình học – các tệp g12/g34 đổ nội dung vào đây */
(function () {
  'use strict';
  const HCM = window.HCM;

  const C = text => ({ type: 'text', text });
  const E = (title, text) => ({ type: 'example', title, text });
  const TIP = text => ({ type: 'tip', text });
  const LIST = items => ({ type: 'list', items });
  const PASSAGE = text => ({ type: 'passage', text });

  const MC = (prompt, options, correct, explanation, extra) =>
    Object.assign({ type: 'single', prompt, options, correct, explanation }, extra || {});
  const TF = (prompt, answer, explanation, extra) =>
    Object.assign({ type: 'truefalse', prompt, answer: !!answer, explanation }, extra || {});
  const FILL = (prompt, answers, explanation, hint) =>
    ({ type: 'fill', prompt, answers: Array.isArray(answers) ? answers : [String(answers)], explanation, hint: hint || '' });
  const MATCH = (prompt, pairs, explanation) =>
    ({ type: 'match', prompt, pairs: pairs.map(p => ({ left: p[0], right: p[1] })), explanation });
  const ORDER = (prompt, items, explanation) =>
    ({ type: 'order', prompt, items, explanation });

  const units = [];

  function addUnits(list) {
    list.forEach(u => units.push(u));
  }

  function addLesson(grade, subject, semester, topicIndex, lesson) {
    const unit = units.find(u => u.grade === grade && u.subject === subject && u.semester === semester);
    const topic = unit && unit.topics ? unit.topics[topicIndex] : null;
    if (!topic) return;
    topic.lessons = (topic.lessons || []).concat([lesson]);
  }

  function addTopics(grade, subject, semester, list) {
    let unit = units.find(u => u.grade === grade && u.subject === subject && u.semester === semester);
    if (!unit) {
      unit = { grade, subject, semester, topics: [] };
      units.push(unit);
    }
    unit.topics = unit.topics || [];
    unit.topics = unit.topics.concat(list);
  }

  function build() {
    const topics = [];
    const lessons = [];
    const questions = [];
    const createdAt = new Date().toISOString();
    const sorted = units.slice().sort((a, b) =>
      a.grade - b.grade || (a.subject === b.subject ? 0 : a.subject === 'toan' ? -1 : 1) || a.semester - b.semester
    );
    sorted.forEach(unit => {
      const unitKey = 'g' + unit.grade + '-' + unit.subject + '-hk' + unit.semester;
      (unit.topics || []).forEach((t, ti) => {
        const topicId = unitKey + '-t' + (ti + 1);
        topics.push({
          id: topicId,
          grade: unit.grade,
          subjectId: unit.subject,
          semester: unit.semester,
          title: t.title,
          icon: t.icon || '📘',
          description: t.description || '',
          order: ti + 1,
          status: 'published',
          createdAt
        });
        (t.lessons || []).forEach((l, li) => {
          const lessonId = topicId + '-l' + (li + 1);
          lessons.push({
            id: lessonId,
            topicId,
            grade: unit.grade,
            subjectId: unit.subject,
            semester: unit.semester,
            title: l.title,
            summary: l.summary || '',
            content: l.content || [],
            order: li + 1,
            createdAt
          });
          (l.questions || []).forEach((q, qi) => {
            questions.push(Object.assign({
              id: lessonId + '-q' + (qi + 1),
              lessonId,
              topicId,
              grade: unit.grade,
              subjectId: unit.subject,
              semester: unit.semester,
              status: 'approved',
              version: 1,
              model: 'curated-v1',
              createdAt
            }, q));
          });
        });
      });
    });
    return { topics, lessons, questions };
  }

  HCM.curriculum = {
    units,
    addUnits,
    addTopics,
    addLesson,
    build,
    u: { C, E, TIP, LIST, PASSAGE, MC, TF, FILL, MATCH, ORDER }
  };
})();
