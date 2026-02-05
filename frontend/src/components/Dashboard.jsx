import React, { useState, useEffect } from 'react';
import FilterPanel from './FilterPanel';
import Charts from './Charts';
import DataTable from './DataTable';
import { fetchData, fetchAnalyticsSummary, fetchAnalyticsByYear, fetchFilters } from '../api/client';
import './Dashboard.css';

const Dashboard = () => {
  const [filters, setFilters] = useState({
    end_year: [],
    topic: [],
    sector: [],
    region: [],
    pestle: [],
    source: [],
    country: [],
  });
  const [data, setData] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [yearlyData, setYearlyData] = useState([]);
  const [filterOptions, setFilterOptions] = useState({});
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  // Fetch filter options on mount
  useEffect(() => {
    const loadFilters = async () => {
      try {
        const options = await fetchFilters();
        setFilterOptions(options);
      } catch (error) {
        console.error('Dashboard: Error loading filters:', error);
      }
    };
    loadFilters();
  }, []);

  // Fetch data and analytics when filters change
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      
      try {
        const [dataRes, analyticsRes, yearlyRes] = await Promise.all([
          fetchData(filters, page),
          fetchAnalyticsSummary(filters),
          fetchAnalyticsByYear(filters),
        ]);

        setData(dataRes.data.data || []);
        setPagination(dataRes.data.pagination || {});
        setAnalytics(analyticsRes.data.data || {});
        setYearlyData(yearlyRes.data.data || []);
      } catch (error) {
        console.error('❌ Error fetching data:', error.message);
        setData([]);
        setPagination({});
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [filters, page]);

  const handleFilterChange = (filterKey, values) => {
    setFilters(prev => {
      const updated = {
        ...prev,
        [filterKey]: values
      };
      return updated;
    });
    setPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      end_year: [],
      topic: [],
      sector: [],
      region: [],
      pestle: [],
      source: [],
      country: [],
    });
    setPage(1);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>📊 Data Visualization Dashboard</h1>
        <p>Analyze trends, insights, and patterns across multiple dimensions</p>
      </header>

      <div className="dashboard-content">
        <div className="sidebar-wrapper">
          <div className="sidebar-content">
            <FilterPanel 
              filterOptions={filterOptions} 
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              filters={filters}
            />
          </div>
        </div>

        <div className="main-content">
          {loading ? (
            <div className="loading">Loading data...</div>
          ) : (
            <>
              <div className="charts-section">
                <Charts 
                  analytics={analytics} 
                  yearlyData={yearlyData}
                  data={data}
                />
              </div>
              <div className="table-section">
                <DataTable 
                  data={data} 
                  pagination={pagination}
                  onPageChange={setPage}
                  currentPage={page}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
