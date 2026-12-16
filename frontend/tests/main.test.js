import { describe, it, expect, beforeEach, vi } from 'vitest';
import { normalizeUrl, saveServerUrl, getServerUrl, renderPlan, fetchPlan } from '../src/main.js';

describe('normalizeUrl', () => {
  it('убирает пробелы и слэш в конце', () => {
    expect(normalizeUrl('  http://localhost:8000/  ')).toBe('http://localhost:8000');
  });

  it('не меняет URL без слэша', () => {
    expect(normalizeUrl('http://localhost:8000')).toBe('http://localhost:8000');
  });
});

describe('localStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('сохраняет адрес сервера', () => {
    saveServerUrl('http://localhost:8000/');
    expect(getServerUrl()).toBe('http://localhost:8000');
  });

  it('возвращает null, если адрес не сохранён', () => {
    expect(getServerUrl()).toBeNull();
  });
});

describe('renderPlan', () => {
  it('содержит все дни недели', () => {
    const plan = {
      meals: [
        { day: 'monday', meal_type: 'breakfast', dish: 'Овсянка' },
        { day: 'tuesday', meal_type: 'lunch', dish: 'Борщ' }
      ]
    };
    const html = renderPlan(plan);
    expect(html).toContain('Понедельник');
    expect(html).toContain('Вторник');
    expect(html).toContain('Овсянка');
    expect(html).toContain('Борщ');
  });

  it('показывает прочерк для отсутствующих блюд', () => {
    const plan = { meals: [] };
    const html = renderPlan(plan);
    expect(html).toContain('—');
  });
});

describe('fetchPlan', () => {
  it('возвращает план при успешном ответе', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ meals: [] })
    });
    const plan = await fetchPlan('http://localhost:8000');
    expect(plan).toEqual({ meals: [] });
    expect(global.fetch).toHaveBeenCalledWith('http://localhost:8000/plan/default');
  });

  it('бросает ошибку при HTTP-ошибке', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: false, status: 500 });
    await expect(fetchPlan('http://localhost:8000')).rejects.toThrow('HTTP 500');
  });
});