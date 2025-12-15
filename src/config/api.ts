// API ключи для OMDb API
export const API_KEYS = ['64405bd2', '9713c5e7'];
export const API_BASE_URL = 'https://www.omdbapi.com';

// Получить случайный API ключ
export const getApiKey = (): string => {
  return API_KEYS[Math.floor(Math.random() * API_KEYS.length)];
};
