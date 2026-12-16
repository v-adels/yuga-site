// Баллы направлений для каждого настроения
const moodScores = {
  calm:       { hatha: 2, vinyasa: 0, ashtanga: 0 },
  anxious:    { hatha: 2, vinyasa: 1, ashtanga: 0 },
  tired:      { hatha: 2, vinyasa: 0, ashtanga: 0 },
  distracted: { hatha: 1, vinyasa: 2, ashtanga: 0 },
  energetic:  { hatha: 0, vinyasa: 1, ashtanga: 2 },
  silence:    { hatha: 2, vinyasa: 0, ashtanga: 0 }
};

// Тексты результатов
const moodResults = {
  hatha: {
    name: "Хатха-йога",
    desc: "Спокойная практика с долгим удержанием поз и дыхательными упражнениями. Поможет восстановить силы, снять напряжение и вернуться к себе."
  },
  vinyasa: {
    name: "Виньяса-флоу",
    desc: "Плавный поток движений в ритме дыхания. Вернёт фокус, снимет тревожность и подарит ощущение лёгкости без сильной нагрузки."
  },
  ashtanga: {
    name: "Аштанга-виньяса-йога",
    desc: "Энергичная практика с фиксированной последовательностью. Отлично подойдёт, если хочется нагрузки, силы и чёткого ритма."
  }
};

// Состояние
const selectedMoods = new Set();
const MAX_MOODS = 2;

// Элементы
const moodCards = document.querySelectorAll('.mood-card');
const moodSubmit = document.getElementById('moodSubmit');
const moodResult = document.getElementById('moodResult');
const moodResultName = document.getElementById('moodResultName');
const moodResultDesc = document.getElementById('moodResultDesc');
const moodRestart = document.getElementById('moodRestart');

// Клик по карточке настроения
moodCards.forEach(card => {
  card.addEventListener('click', () => {
    const mood = card.dataset.mood;

    // Если уже выбрано — снимаем выбор
    if (selectedMoods.has(mood)) {
      selectedMoods.delete(mood);
      card.classList.remove('selected');
      return;
    }

    // Если уже выбрано 2 — не даём выбрать третье
    if (selectedMoods.size >= MAX_MOODS) {
      alert('Можно выбрать максимум 2 настроения 🌿');
      return;
    }

    selectedMoods.add(mood);
    card.classList.add('selected');
  });
});

// Кнопка "Подобрать"
moodSubmit.addEventListener('click', () => {
  if (selectedMoods.size === 0) {
    alert('Выбери хотя бы одно настроение 🌿');
    return;
  }

  // Суммируем баллы
  const totals = { hatha: 0, vinyasa: 0, ashtanga: 0 };
  selectedMoods.forEach(mood => {
    const s = moodScores[mood];
    totals.hatha += s.hatha;
    totals.vinyasa += s.vinyasa;
    totals.ashtanga += s.ashtanga;
  });

  // Определяем победителя (приоритет при ничьей: hatha > vinyasa > ashtanga)
  let winner = 'hatha';
  if (totals.vinyasa > totals[winner]) winner = 'vinyasa';
  if (totals.ashtanga > totals[winner]) winner = 'ashtanga';

  // Показываем результат
  moodResultName.textContent = moodResults[winner].name;
  moodResultDesc.textContent = moodResults[winner].desc;
  moodResult.style.display = 'flex';
  moodSubmit.style.display = 'none';

  moodResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Кнопка "Выбрать другое настроение"
moodRestart.addEventListener('click', () => {
  selectedMoods.clear();
  moodCards.forEach(c => c.classList.remove('selected'));
  moodResult.style.display = 'none';
  moodSubmit.style.display = 'inline-block';
  document.querySelector('.mood-grid').scrollIntoView({ behavior: 'smooth', block: 'center' });
});