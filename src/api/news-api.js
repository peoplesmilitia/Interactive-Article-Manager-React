import { API_KEY, API_URL } from '../config.sample.js';

/**
 * Fetch top headline sources from NewsAPI
 * @throws {Error} If the fetch operation fails
 * @returns NewsAPI source data
 */
async function fetchTopHeadlineSources() {
  try {
    const response = await fetch(`${API_URL}/top-headlines/sources?apiKey=${API_KEY}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.sources;
  } catch (error) {
    throw new Error(`Error fetching sources: ${error}`);
  }
}

/**
 * Fetch top headlines from NewsAPI for a given source
 * @param {string} source - The news source identifier
 * @throws {Error} If the fetch operation fails
 * @returns NewsAPI articles data
 */
async function fetchTopHeadlines(source) {
  try {
    const response = await fetch(`${API_URL}/top-headlines?apiKey=${API_KEY}&sources=${source}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.articles;
  } catch (error) {
    throw new Error(`Error fetching headlines for source: ${source} - ${error.message}`);
  }
}

export { fetchTopHeadlineSources, fetchTopHeadlines };
