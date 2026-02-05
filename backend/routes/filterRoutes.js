import express from 'express';
import Data from '../models/DataModel.js';

const router = express.Router();

// Get unique values for each filter
router.get('/years', async (req, res) => {
  try {
    const years = await Data.distinct('end_year');
    const filteredYears = years
      .filter(y => y && y !== '')
      .map(y => {
        const num = parseInt(y);
        return isNaN(num) ? y : num;
      })
      .sort((a, b) => b - a);
    res.json({ success: true, data: filteredYears });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/topics', async (req, res) => {
  try {
    const topics = await Data.distinct('topic');
    res.json({ success: true, data: topics.filter(t => t).sort() });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/sectors', async (req, res) => {
  try {
    const sectors = await Data.distinct('sector');
    res.json({ success: true, data: sectors.filter(s => s).sort() });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/regions', async (req, res) => {
  try {
    const regions = await Data.distinct('region');
    res.json({ success: true, data: regions.filter(r => r).sort() });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/pest', async (req, res) => {
  try {
    const pest = await Data.distinct('pestle');
    res.json({ success: true, data: pest.filter(p => p).sort() });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/sources', async (req, res) => {
  try {
    const sources = await Data.distinct('source');
    res.json({ success: true, data: sources.filter(s => s).sort() });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/swot', async (req, res) => {
  try {
    const swot = await Data.distinct('swot');
    res.json({ success: true, data: swot.filter(s => s).sort() });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/countries', async (req, res) => {
  try {
    const countries = await Data.distinct('country');
    res.json({ success: true, data: countries.filter(c => c).sort() });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/cities', async (req, res) => {
  try {
    const cities = await Data.distinct('city');
    res.json({ success: true, data: cities.filter(c => c).sort() });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
