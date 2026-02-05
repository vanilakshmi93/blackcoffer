import axios from 'axios';
import qs from 'qs';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  paramsSerializer: params => {
    return qs.stringify(params, { arrayFormat: 'repeat' });
  }
});

export const fetchData = (filters, page = 1, limit = 20) => {
  const params = { page, limit };
  
  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value) && value.length > 0) {
      // Convert all values to strings for consistency
      const cleanedValues = value.map(v => String(v).trim()).filter(v => v);
      if (cleanedValues.length > 0) {
        params[key] = cleanedValues;
      }
    } else if (!Array.isArray(value) && value) {
      params[key] = String(value).trim();
    }
  });
  
  return client.get('/data', { params });
};

export const fetchAnalyticsSummary = (filters) => {
  const params = {};
  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value) && value.length > 0) {
      params[key] = value.map(v => String(v).trim()).filter(v => v);
    } else if (!Array.isArray(value) && value) {
      params[key] = String(value).trim();
    }
  });
  return client.get('/data/analytics/summary', { params });
};

export const fetchAnalyticsByYear = (filters) => {
  const params = {};
  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value) && value.length > 0) {
      params[key] = value.map(v => String(v).trim()).filter(v => v);
    } else if (!Array.isArray(value) && value) {
      params[key] = String(value).trim();
    }
  });
  return client.get('/data/analytics/by-year', { params });
};

export const fetchFilters = async () => {
  try {
    const [years, topics, sectors, regions, pest, sources, countries] = await Promise.all([
      client.get('/filters/years'),
      client.get('/filters/topics'),
      client.get('/filters/sectors'),
      client.get('/filters/regions'),
      client.get('/filters/pest'),
      client.get('/filters/sources'),
      client.get('/filters/countries'),
    ]);

    // Helper to ensure we get arrays and convert to strings
    const ensureArray = (data) => {
      const arr = Array.isArray(data) ? data : [];
      return arr
        .map(v => String(v).trim())
        .filter(v => v !== '' && v !== 'undefined' && v !== 'null')
        .filter((v, i, a) => a.indexOf(v) === i); // Remove duplicates
    };

    const result = {
      years: ensureArray(years.data.data),
      topics: ensureArray(topics.data.data),
      sectors: ensureArray(sectors.data.data),
      regions: ensureArray(regions.data.data),
      pest: ensureArray(pest.data.data),
      sources: ensureArray(sources.data.data),
      countries: ensureArray(countries.data.data),
    };

    return result;
  } catch (error) {
    console.error('Error fetching filters:', error.message);
    console.error('Error details:', error);
    return {
      years: [],
      topics: [],
      sectors: [],
      regions: [],
      pest: [],
      sources: [],
      countries: [],
    };
  }
};

export default client;
