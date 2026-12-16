const STORAGE_KEY = 'mealPlannerServerUrl';

export function normalizeUrl(url) {
  return url.trim().replace(/\/$/, '');
}

export function saveServerUrl(url) {
  const normalized = normalizeUrl(url);
  localStorage.setItem(STORAGE_KEY, normalized);
  return normalized;
}

export function getServerUrl() {
  return localStorage.getItem(STORAGE_KEY);
}

export function renderPlan(plan) {
  const daysOrder = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const daysRu = {
    monday: 'Понедельник',
    tuesday: 'Вторник',
    wednesday: 'Среда',
    thursday: 'Четверг',
    friday: 'Пятница',
    saturday: 'Суббота',
    sunday: 'Воскресенье'
  };

  const byDay = {};
  plan.meals.forEach((m) => {
    if (!byDay[m.day]) byDay[m.day] = {};
    byDay[m.day][m.meal_type] = m.dish;
  });

  let html = '<div class="table-wrap"><table><thead><tr><th>День</th><th>Завтрак</th><th>Обед</th><th>Ужин</th></tr></thead><tbody>';
  daysOrder.forEach((day) => {
    const dayMeals = byDay[day] || {};
    html += `<tr><td>${daysRu[day]}</td>`;
    ['breakfast', 'lunch', 'dinner'].forEach((mt) => {
      html += `<td>${dayMeals[mt] || '—'}</td>`;
    });
    html += '</tr>';
  });
  html += '</tbody></table></div>';
  return html;
}

export async function fetchPlan(baseUrl) {
  const resp = await fetch(`${baseUrl}/plan/default`);
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  return resp.json();
}

if (typeof document !== 'undefined') {
  const serverUrlInput = document.getElementById('serverUrl');
  const saveBtn = document.getElementById('saveUrl');
  const saveStatus = document.getElementById('saveStatus');
  const generateBtn = document.getElementById('generateBtn');
  const resultDiv = document.getElementById('result');

  if (serverUrlInput && saveBtn && generateBtn && resultDiv) {
    const savedUrl = getServerUrl();
    if (savedUrl) serverUrlInput.value = savedUrl;

    saveBtn.addEventListener('click', () => {
      const url = serverUrlInput.value.trim();
      if (!url) {
        saveStatus.textContent = 'Введите адрес';
        saveStatus.className = 'status error';
        return;
      }
      saveServerUrl(url);
      saveStatus.textContent = 'Сохранено!';
      saveStatus.className = 'status success';
      setTimeout(() => {
        saveStatus.textContent = '';
        saveStatus.className = 'status';
      }, 2000);
    });

    generateBtn.addEventListener('click', async () => {
      const baseUrl = getServerUrl() || normalizeUrl(serverUrlInput.value);
      if (!baseUrl) {
        resultDiv.innerHTML = '<div class="error-box">Сначала сохраните адрес сервера.</div>';
        return;
      }
      resultDiv.innerHTML = '<div class="loading"><span class="spinner"></span>Загрузка...</div>';
      try {
        const plan = await fetchPlan(baseUrl);
        resultDiv.innerHTML = renderPlan(plan);
      } catch (err) {
        resultDiv.innerHTML = `<div class="error-box">Ошибка: ${err.message}. Убедитесь, что сервер запущен по адресу ${baseUrl}</div>`;
      }
    });
  }
}