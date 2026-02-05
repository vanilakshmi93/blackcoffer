import React from 'react';
import {
  LineChart, Line, BarChart, Bar, ScatterChart, Scatter, AreaChart, Area,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, ComposedChart
} from 'recharts';
import { MdShowChart, MdTrendingUp, MdFlashOn, MdDataUsage } from 'react-icons/md';
import './Charts.css';

const Charts = ({ analytics, yearlyData, data }) => {
  if (!analytics || !data) {
    return <div className="charts-section">Loading charts...</div>;
  }

  // Prepare data for various charts
  const getTopicData = () => {
    const topicMap = {};
    data.forEach(item => {
      if (!topicMap[item.topic]) {
        topicMap[item.topic] = {
          name: item.topic || 'Unknown',
          intensity: 0,
          relevance: 0,
          likelihood: 0,
          count: 0
        };
      }
      topicMap[item.topic].intensity += item.intensity || 0;
      topicMap[item.topic].relevance += item.relevance || 0;
      topicMap[item.topic].likelihood += item.likelihood || 0;
      topicMap[item.topic].count += 1;
    });
    return Object.values(topicMap)
      .sort((a, b) => b.intensity - a.intensity)
      .slice(0, 8);
  };

  const getRegionData = () => {
    const regionMap = {};
    data.forEach(item => {
      if (!regionMap[item.region]) {
        regionMap[item.region] = {
          name: item.region || 'Unknown',
          intensity: 0,
          relevance: 0,
          likelihood: 0,
          count: 0
        };
      }
      regionMap[item.region].intensity += item.intensity || 0;
      regionMap[item.region].relevance += item.relevance || 0;
      regionMap[item.region].likelihood += item.likelihood || 0;
      regionMap[item.region].count += 1;
    });
    return Object.values(regionMap)
      .sort((a, b) => b.intensity - a.intensity)
      .slice(0, 8);
  };

  const getCountryData = () => {
    const countryMap = {};
    data.forEach(item => {
      if (!countryMap[item.country]) {
        countryMap[item.country] = {
          name: item.country || 'Unknown',
          count: 0,
          avgIntensity: 0,
          totalIntensity: 0
        };
      }
      countryMap[item.country].count += 1;
      countryMap[item.country].totalIntensity += item.intensity || 0;
    });
    return Object.values(countryMap)
      .map(c => ({
        ...c,
        avgIntensity: parseFloat((c.totalIntensity / c.count).toFixed(2))
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
  };

  const getIntensityRelevanceData = () => {
    return data
      .filter(item => item.intensity && item.relevance)
      .map(item => ({
        intensity: item.intensity,
        relevance: item.relevance,
        likelihood: item.likelihood || 0,
        topic: item.topic
      }))
      .slice(0, 50);
  };

  const getLikelihoodDistribution = () => {
    const likelihoodMap = {};
    data.forEach(item => {
      const likelihood = item.likelihood || 0;
      likelihoodMap[likelihood] = (likelihoodMap[likelihood] || 0) + 1;
    });
    return Object.entries(likelihoodMap)
      .map(([key, count]) => ({
        name: `${key}`,
        value: count
      }))
      .sort((a, b) => parseFloat(a.name) - parseFloat(b.name));
  };

  const getYearDistribution = () => {
    const yearMap = {};
    data.forEach(item => {
      const year = item.end_year || item.start_year || 'Unknown';
      yearMap[year] = (yearMap[year] || 0) + 1;
    });
    return Object.entries(yearMap)
      .map(([key, count]) => ({
        name: key,
        value: count
      }))
      .sort((a, b) => parseFloat(a.name) - parseFloat(b.name))
      .slice(-10);
  };

  const getSWOTDistribution = () => {
    const swotMap = {};
    data.forEach(item => {
      const swot = item.swot || 'Unknown';
      swotMap[swot] = (swotMap[swot] || 0) + 1;
    });
    return Object.entries(swotMap).map(([key, count]) => ({
      name: key,
      value: count
    }));
  };

  const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe', '#43e97b', '#fa709a', '#fee140', '#ff6b6b', '#4ecdc4'];

  const topicData = getTopicData();
  const regionData = getRegionData();
  const countryData = getCountryData();
  const scatterData = getIntensityRelevanceData();
  const likelihoodData = getLikelihoodDistribution();
  const yearData = getYearDistribution();
  const swotData = getSWOTDistribution();

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{payload[0].payload.name || payload[0].name}</p>
          <p className="tooltip-value">{payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="charts-container">
      <div className="charts-header">
        <h2><MdShowChart /> Analytics & Insights Dashboard</h2>
        <p className="header-subtitle">Data-driven visualizations from {analytics?.totalRecords || 0} records</p>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card intensity-card">
          <div className="card-top">
            <MdShowChart className="card-icon" />
            <span className="card-badge">Intensity</span>
          </div>
          <div className="card-value">{analytics?.avgIntensity?.toFixed(1) || 0}</div>
          <div className="card-label">Average Score</div>
        </div>
        <div className="summary-card likelihood-card">
          <div className="card-top">
            <MdFlashOn className="card-icon" />
            <span className="card-badge">Likelihood</span>
          </div>
          <div className="card-value">{analytics?.avgLikelihood?.toFixed(1) || 0}</div>
          <div className="card-label">Average Score</div>
        </div>
        <div className="summary-card relevance-card">
          <div className="card-top">
            <MdTrendingUp className="card-icon" />
            <span className="card-badge">Relevance</span>
          </div>
          <div className="card-value">{analytics?.avgRelevance?.toFixed(1) || 0}</div>
          <div className="card-label">Average Score</div>
        </div>
        <div className="summary-card records-card">
          <div className="card-top">
            <MdDataUsage className="card-icon" />
            <span className="card-badge">Total</span>
          </div>
          <div className="card-value">{(analytics?.totalRecords || 0).toLocaleString()}</div>
          <div className="card-label">Records</div>
        </div>
      </div>

      {/* Charts Grid - Row 1 */}
      <div className="charts-grid">
        {/* Intensity by Topic - Large */}
        <div className="chart-box chart-large">
          <div className="chart-header">
            <h3>Top Topics by Intensity</h3>
            <span className="chart-count">{topicData.length} topics</span>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={topicData} margin={{ top: 10, right: 30, left: 20, bottom: 80 }}>
              <defs>
                <linearGradient id="colorIntensity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#667eea" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#667eea" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="intensity" fill="url(#colorIntensity)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Intensity vs Relevance Scatter - Large */}
        <div className="chart-box chart-large">
          <div className="chart-header">
            <h3>Intensity vs Relevance Matrix</h3>
            <span className="chart-count">{scatterData.length} data points</span>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <defs>
                <linearGradient id="scatterGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#667eea" />
                  <stop offset="100%" stopColor="#764ba2" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="intensity" label={{ value: 'Intensity', position: 'bottom', offset: 5 }} fontSize={12} />
              <YAxis dataKey="relevance" label={{ value: 'Relevance', angle: -90, position: 'insideLeft' }} fontSize={12} />
              <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
              <Scatter data={scatterData} fill="url(#scatterGradient)" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Grid - Row 2 */}
      <div className="charts-grid">
        {/* Intensity by Region */}
        <div className="chart-box">
          <div className="chart-header">
            <h3>Intensity by Region</h3>
            <span className="chart-count">{regionData.length} regions</span>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={regionData} layout="vertical" margin={{ top: 10, right: 30, left: 120, bottom: 10 }}>
              <defs>
                <linearGradient id="colorRegion" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="5%" stopColor="#764ba2" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#764ba2" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis type="number" fontSize={12} />
              <YAxis dataKey="name" type="category" width={110} fontSize={11} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="intensity" fill="url(#colorRegion)" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Records by Country */}
        <div className="chart-box">
          <div className="chart-header">
            <h3>Top Countries by Records</h3>
            <span className="chart-count">{countryData.length} countries</span>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={countryData} margin={{ top: 10, right: 30, left: 20, bottom: 80 }}>
              <defs>
                <linearGradient id="colorCountry" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#43e97b" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#43e97b" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} fontSize={11} />
              <YAxis fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" fill="url(#colorCountry)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Likelihood Distribution */}
        <div className="chart-box">
          <div className="chart-header">
            <h3>Likelihood Distribution</h3>
            <span className="chart-count">{likelihoodData.length} levels</span>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={likelihoodData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={90}
                innerRadius={30}
                fill="#8884d8"
                dataKey="value"
              >
                {likelihoodData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Grid - Row 3 */}
      <div className="charts-grid">
        {/* Year Trend */}
        {yearData && yearData.length > 0 && (
          <div className="chart-box chart-large">
            <div className="chart-header">
              <h3>Records Trend by Year</h3>
              <span className="chart-count">{yearData.length} years</span>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={yearData} margin={{ top: 10, right: 30, left: 20, bottom: 10 }}>
                <defs>
                  <linearGradient id="colorYear" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#667eea" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#667eea" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="value" stroke="#667eea" fill="url(#colorYear)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* SWOT Distribution */}
        <div className="chart-box">
          <div className="chart-header">
            <h3>SWOT Analysis</h3>
            <span className="chart-count">{swotData.length} categories</span>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={swotData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={90}
                fill="#8884d8"
                dataKey="value"
              >
                {swotData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Charts;
