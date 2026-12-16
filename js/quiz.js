// Результаты
const results = {
  hatha: {
    name: "Хатха-йога",
    desc: "Спокойная практика для гармонии тела и духа. Идеально подходит для восстановления, работы с дыханием и гибкостью."
  },
  vinyasa: {
    name: "Виньяса-флоу",
    desc: "Динамичная практика, где движения синхронизированы с дыханием. Поможет снять напряжение и вернуть фокус."
  },
  ashtanga: {
    name: "Аштанга-виньяса-йога",
    desc: "Энергичная и дисциплинированная практика для тех, кто хочет силы, выносливости и концентрации."
  }
};

// Элементы
const quizIntro = document.getElementById('quizIntro');
const quizStartBtn = document.getElementById('quizStartBtn');
const quizQuestions = document.getElementById('quizQuestions');
const quizSubmit = document.getElementById('quizSubmit');
const quizResult = document.getElementById('quizResult');
const quizResultName = document.getElementById('quizResultName');
const quizResultDesc = document.getElementById('quizResultDesc');
const quizRestart = document.getElementById('quizRestart');

const quizBlocks = document.querySelectorAll('.quiz-block');
const selectedAnswers = {};

// Клик по "Пройти квиз" → показать вопросы
quizStartBtn.addEventListener('click', () => {
  quizIntro.style.display = 'none';
  quizQuestions.style.display = 'block';
  quizQuestions.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Выбор варианта ответа
quizBlocks.forEach((block, questionIndex) => {
  const options = block.querySelectorAll('.quiz-option');
  options.forEach(option => {
    option.addEventListener('click', () => {
      options.forEach(o => o.classList.remove('selected'));
      option.classList.add('selected');
      selectedAnswers[questionIndex] = option.dataset.score;
    });
  });
});

// Клик по "получить результат"
quizSubmit.addEventListener('click', () => {
  const total = quizBlocks.length;
  const answered = Object.keys(selectedAnswers).length;

  if (answered < total) {
    alert('Ответь на все вопросы, чтобы получить результат 🌿');
    return;
  }

  const scores = { hatha: 0, vinyasa: 0, ashtanga: 0 };
  Object.values(selectedAnswers).forEach(dir => scores[dir]++);

  let winner = 'hatha';
  if (scores.vinyasa > scores[winner]) winner = 'vinyasa';
  if (scores.ashtanga > scores[winner]) winner = 'ashtanga';

  quizResultName.textContent = results[winner].name;
  quizResultDesc.textContent = results[winner].desc;
  quizQuestions.style.display = 'none';
  quizResult.style.display = 'flex';
  quizResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Пройти заново
quizRestart.addEventListener('click', () => {
  Object.keys(selectedAnswers).forEach(k => delete selectedAnswers[k]);
  document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
  quizResult.style.display = 'none';
  quizQuestions.style.display = 'block';
  quizQuestions.scrollIntoView({ behavior: 'smooth', block: 'start' });
});