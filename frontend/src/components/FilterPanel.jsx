import React, { useMemo, useState } from 'react';
import { MdFilterList, MdClear } from 'react-icons/md';
import './FilterPanel.css';

const FilterPanel = ({ filterOptions, onFilterChange, filters, onClearFilters }) => {
  const [expandedFilters, setExpandedFilters] = useState({
    end_year: true,
    topic: true,
    sector: true,
    region: true,
    pestle: true,
    source: true,
    country: true,
  });

  const toggleFilter = (filterName) => {
    setExpandedFilters(prev => ({
      ...prev,
      [filterName]: !prev[filterName]
    }));
  };

  const [search, setSearch] = useState({});

  const handleCheckboxChange = (filterKey, value, isChecked) => {
    const currentFilters = filters[filterKey] || [];
    const strValue = String(value);

    let newFilters;
    if (isChecked) {
      newFilters = [...currentFilters, strValue];
    } else {
      newFilters = currentFilters.filter(item => String(item) !== strValue);
    }

    onFilterChange(filterKey, newFilters);
  };

  const getActiveFilterCount = (filterKey) => {
    return (filters[filterKey] || []).length;
  };

  const filterCategories = useMemo(() => ([
    { key: 'end_year', label: 'Year', values: filterOptions.years || [] },
    { key: 'topic', label: 'Topic', values: filterOptions.topics || [] },
    { key: 'sector', label: 'Sector', values: filterOptions.sectors || [] },
    { key: 'region', label: 'Region', values: filterOptions.regions || [] },
    { key: 'pestle', label: 'PESTLE', values: filterOptions.pest || [] },
    { key: 'source', label: 'Source', values: filterOptions.sources || [] },
    { key: 'country', label: 'Country', values: filterOptions.countries || [] },
  ]), [filterOptions]);

  const totalActiveFilters = Object.values(filters).reduce((sum, val) => {
    return sum + (Array.isArray(val) ? val.length : 0);
  }, 0);

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h2>
          <MdFilterList /> Filters
          {totalActiveFilters > 0 && <span className="badge">{totalActiveFilters}</span>}
        </h2>
        {totalActiveFilters > 0 && (
          <button className="clear-all-btn" onClick={onClearFilters}>
            <MdClear /> Clear All
          </button>
        )}
      </div>

      <div className="filters-list">
        {filterCategories.map(category => {
          const activeCount = getActiveFilterCount(category.key);
          const rawValues = category.values || [];
          
          // Clean and sort values
          let values = rawValues
            .filter(v => v !== '' && v !== null && v !== undefined)
            .map(v => String(v).trim());
          
          values = [...new Set(values)]; // Remove duplicates
          
          // Sort - special handling for years
          if (category.key === 'end_year') {
            values = values.sort((a, b) => {
              const numA = parseInt(a);
              const numB = parseInt(b);
              return !isNaN(numA) && !isNaN(numB) ? numA - numB : a.localeCompare(b);
            });
          } else {
            values = values.sort();
          }

          const q = (search[category.key] || '').toLowerCase();
          const visibleValues = q
            ? values.filter(v => String(v).toLowerCase().includes(q))
            : values;

          const selectedSet = new Set((filters[category.key] || []).map(String));
          
          return (
            <div key={category.key} className="filter-group">
              <button
                className={`filter-toggle ${expandedFilters[category.key] ? 'open' : ''}`}
                onClick={() => toggleFilter(category.key)}
              >
                <span className="filter-label">
                  {category.label}
                  {activeCount > 0 && <span className="count">{activeCount}</span>}
                  {values.length > 0 && <span className="count" style={{marginLeft: '5px', backgroundColor: '#e0e0e0', color: '#333', fontSize: '11px'}}>({values.length})</span>}
                </span>
                <span className="arrow">▼</span>
              </button>

              {expandedFilters[category.key] && (
                <div className="filter-options open">
                  {values.length > 0 ? (
                    <>
                      <input
                        className="filter-search"
                        placeholder={`Search ${category.label}...`}
                        value={search[category.key] || ''}
                        onChange={(e) =>
                          setSearch(prev => ({ ...prev, [category.key]: e.target.value }))
                        }
                      />

                      <div className="filter-actions">
                        <button
                          type="button"
                          onClick={() => {
                            const current = (filters[category.key] || []).map(String);
                            const merged = Array.from(new Set([...current, ...visibleValues.map(String)]));
                            onFilterChange(category.key, merged);
                          }}
                          disabled={visibleValues.length === 0}
                        >
                          Select all (visible)
                        </button>
                        <button
                          type="button"
                          onClick={() => onFilterChange(category.key, [])}
                          disabled={(filters[category.key] || []).length === 0}
                        >
                          Clear
                        </button>
                      </div>

                      {visibleValues.map((value, idx) => {
                      const strValue = String(value);
                      const isChecked = selectedSet.has(strValue);
                      
                      return (
                        <div key={`${category.key}-${value}-${idx}`} className="filter-option">
                          <input
                            type="checkbox"
                            id={`${category.key}-${value}-${idx}`}
                            checked={isChecked}
                            onChange={(e) => handleCheckboxChange(category.key, value, e.target.checked)}
                          />
                          <label htmlFor={`${category.key}-${value}-${idx}`} className="label-text">
                            {value || 'Unknown'}
                          </label>
                        </div>
                      );
                      })}
                    </>
                  ) : (
                    <div className="no-options">No options available</div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FilterPanel;
