import express from 'express';
import Data from '../models/DataModel.js';

const router = express.Router();

// Get all data with filters
router.get('/', async (req, res) => {
  try {
    const { 
      end_year, 
      topic, 
      sector, 
      region, 
      pestle, 
      source, 
      swot,
      country,
      city,
      page = 1,
      limit = 20
    } = req.query;

    let filter = {};

    // Handle array filters (comma-separated or repeated query params)
    if (end_year) {
      const years = Array.isArray(end_year) ? end_year : [end_year];
      const yearArray = years
        .filter(y => y && y !== '')
        .map(y => {
          const num = parseInt(y);
          return isNaN(num) ? y : num;
        });
      if (yearArray.length > 0) {
        filter.end_year = { $in: yearArray };
        console.log('✅ APPLIED YEAR FILTER:', yearArray);
      }
    }
    if (topic) {
      const topics = Array.isArray(topic) ? topic : [topic];
      const topicArray = topics.filter(t => t && t !== '');
      if (topicArray.length > 0) {
        filter.topic = { $in: topicArray };
        console.log('✅ APPLIED TOPIC FILTER:', topicArray);
      }
    }
    if (sector) {
      const sectors = Array.isArray(sector) ? sector : [sector];
      const sectorArray = sectors.filter(s => s && s !== '');
      if (sectorArray.length > 0) {
        filter.sector = { $in: sectorArray };
        console.log('✅ APPLIED SECTOR FILTER:', sectorArray);
      }
    }
    if (region) {
      const regions = Array.isArray(region) ? region : [region];
      const regionArray = regions.filter(r => r && r !== '');
      if (regionArray.length > 0) {
        filter.region = { $in: regionArray };
        console.log('✅ APPLIED REGION FILTER:', regionArray);
      }
    }
    if (pestle) {
      const pestles = Array.isArray(pestle) ? pestle : [pestle];
      const pestleArray = pestles.filter(p => p && p !== '');
      if (pestleArray.length > 0) {
        filter.pestle = { $in: pestleArray };
        console.log('✅ APPLIED PESTLE FILTER:', pestleArray);
      }
    }
    if (source) {
      const sources = Array.isArray(source) ? source : [source];
      const sourceArray = sources.filter(s => s && s !== '');
      if (sourceArray.length > 0) {
        filter.source = { $in: sourceArray };
      }
    }
    if (swot) {
      const swots = Array.isArray(swot) ? swot : [swot];
      const swotArray = swots.filter(s => s && s !== '');
      if (swotArray.length > 0) {
        filter.swot = { $in: swotArray };
      }
    }
    if (country) {
      const countries = Array.isArray(country) ? country : [country];
      const countryArray = countries.filter(c => c && c !== '');
      if (countryArray.length > 0) {
        filter.country = { $in: countryArray };
      }
    }
    if (city) {
      const cities = Array.isArray(city) ? city : [city];
      const cityArray = cities.filter(c => c && c !== '');
      if (cityArray.length > 0) {
        filter.city = { $in: cityArray };
      }
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const data = await Data.find(filter)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ end_year: -1 });

    const total = await Data.countDocuments(filter);

    res.json({
      success: true,
      data,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get analytics/aggregations
router.get('/analytics/summary', async (req, res) => {
  try {
    const { end_year, topic, sector, region, pestle, source, swot, country, city } = req.query;

    let match = {};
    
    if (end_year) {
      const years = Array.isArray(end_year) ? end_year : [end_year];
      const yearArray = years
        .filter(y => y && y !== '')
        .map(y => {
          const num = parseInt(y);
          return isNaN(num) ? y : num;
        });
      if (yearArray.length > 0) {
        match.end_year = { $in: yearArray };
      }
    }
    if (topic) {
      const topics = Array.isArray(topic) ? topic : [topic];
      const topicArray = topics.filter(t => t && t !== '');
      if (topicArray.length > 0) {
        match.topic = { $in: topicArray };
      }
    }
    if (sector) {
      const sectors = Array.isArray(sector) ? sector : [sector];
      const sectorArray = sectors.filter(s => s && s !== '');
      if (sectorArray.length > 0) {
        match.sector = { $in: sectorArray };
      }
    }
    if (region) {
      const regions = Array.isArray(region) ? region : [region];
      const regionArray = regions.filter(r => r && r !== '');
      if (regionArray.length > 0) {
        match.region = { $in: regionArray };
      }
    }
    if (pestle) {
      const pestles = Array.isArray(pestle) ? pestle : [pestle];
      const pestleArray = pestles.filter(p => p && p !== '');
      if (pestleArray.length > 0) {
        match.pestle = { $in: pestleArray };
      }
    }
    if (source) {
      const sources = Array.isArray(source) ? source : [source];
      const sourceArray = sources.filter(s => s && s !== '');
      if (sourceArray.length > 0) {
        match.source = { $in: sourceArray };
      }
    }
    if (swot) {
      const swots = Array.isArray(swot) ? swot : [swot];
      const swotArray = swots.filter(s => s && s !== '');
      if (swotArray.length > 0) {
        match.swot = { $in: swotArray };
      }
    }
    if (country) {
      const countries = Array.isArray(country) ? country : [country];
      const countryArray = countries.filter(c => c && c !== '');
      if (countryArray.length > 0) {
        match.country = { $in: countryArray };
      }
    }
    if (city) {
      const cities = Array.isArray(city) ? city : [city];
      const cityArray = cities.filter(c => c && c !== '');
      if (cityArray.length > 0) {
        match.city = { $in: cityArray };
      }
    }

    const analytics = await Data.aggregate([
      { $match: match },
      {
        $group: {
          _id: null,
          avgIntensity: { $avg: '$intensity' },
          avgRelevance: { $avg: '$relevance' },
          avgLikelihood: { $avg: '$likelihood' },
          totalRecords: { $sum: 1 }
        }
      }
    ]);

    res.json({ success: true, data: analytics[0] || {} });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get data by year
router.get('/analytics/by-year', async (req, res) => {
  try {
    const { end_year, topic, sector, region, pestle, source, swot, country, city } = req.query;

    let match = {};
    
    if (end_year) {
      const years = Array.isArray(end_year) ? end_year : [end_year];
      match.end_year = { $in: years.map(y => {
        const num = parseInt(y);
        return isNaN(num) ? y : num;
      }).filter(y => y !== '') };
    }
    if (topic) {
      const topics = Array.isArray(topic) ? topic : [topic];
      match.topic = { $in: topics.filter(t => t) };
    }
    if (sector) {
      const sectors = Array.isArray(sector) ? sector : [sector];
      match.sector = { $in: sectors.filter(s => s) };
    }
    if (region) {
      const regions = Array.isArray(region) ? region : [region];
      match.region = { $in: regions.filter(r => r) };
    }
    if (pestle) {
      const pestles = Array.isArray(pestle) ? pestle : [pestle];
      match.pestle = { $in: pestles.filter(p => p) };
    }
    if (source) {
      const sources = Array.isArray(source) ? source : [source];
      match.source = { $in: sources.filter(s => s) };
    }
    if (swot) {
      const swots = Array.isArray(swot) ? swot : [swot];
      match.swot = { $in: swots.filter(s => s && s !== '') };
    }
    if (country) {
      const countries = Array.isArray(country) ? country : [country];
      match.country = { $in: countries.filter(c => c) };
    }
    if (city) {
      const cities = Array.isArray(city) ? city : [city];
      match.city = { $in: cities.filter(c => c && c !== '') };
    }

    const data = await Data.aggregate([
      { $match: match },
      {
        $group: {
          _id: '$end_year',
          count: { $sum: 1 },
          avgIntensity: { $avg: '$intensity' },
          avgRelevance: { $avg: '$relevance' },
          avgLikelihood: { $avg: '$likelihood' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
