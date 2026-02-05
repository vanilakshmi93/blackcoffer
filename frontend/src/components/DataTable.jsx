import React from 'react';
import { MdTableChart } from 'react-icons/md';
import './DataTable.css';

const DataTable = ({ data, pagination, onPageChange, currentPage }) => {
  return (
    <div className="table-container">
      <div className="table-header">
        <h2><MdTableChart /> Data Records</h2>
        <span className="record-count">Total: {pagination?.total || 0} records</span>
      </div>
      
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Year</th>
              <th>Topic</th>
              <th>Sector</th>
              <th>Region</th>
              <th>Country</th>
              <th>Intensity</th>
              <th>Likelihood</th>
              <th>Relevance</th>
              <th>PESTLE</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            {data && data.length > 0 ? (
              data.map((item, idx) => (
                <tr key={idx}>
                  <td className="year-cell">{item.end_year || '-'}</td>
                  <td className="topic-cell" title={item.topic}>{item.topic || '-'}</td>
                  <td>{item.sector || '-'}</td>
                  <td>{item.region || '-'}</td>
                  <td>{item.country || '-'}</td>
                  <td className="numeric intensity-cell">{item.intensity || 0}</td>
                  <td className="numeric likelihood-cell">{item.likelihood || 0}</td>
                  <td className="numeric relevance-cell">{item.relevance || 0}</td>
                  <td>{item.pestle || '-'}</td>
                  <td className="source-cell">{item.source || '-'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" className="no-data">No data available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="btn btn-prev"
        >
          ← Previous
        </button>
        <span className="page-info">
          Page {currentPage} of {pagination?.pages || 1}
        </span>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === pagination?.pages}
          className="btn btn-next"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default DataTable;
