import React, { useState } from 'react';
import FilterBar from '../components/FilterBar';
import LogList from '../components/LogList';
import useLogs from '../hooks/useLogs';
import AddLogForm from '../components/AddLogForm';
import '../styles/LogViewer.css';

interface Filters {
  message: string;
  level: string[];
  resourceId: string;
  timestamp_start: Date | null;
  timestamp_end: Date | null;
}

export default function LogViewer() {
  const [filters, setFilters] = useState<Filters>({
    message: '',
    level: [],
    resourceId: '',
    timestamp_start: null,
    timestamp_end: null
  });

  const [showForm, setShowForm] = useState(false);

  const apiFilters = {
    ...filters,
    timestamp_start: filters.timestamp_start ? filters.timestamp_start.toISOString() : '',
    timestamp_end: filters.timestamp_end ? filters.timestamp_end.toISOString() : ''
  };

  const { logs, loading } = useLogs(apiFilters);

  return (
    <div className="log-viewer">
      <div className="filter-bar" style={{ justifyContent: 'space-between', alignItems: 'stretch' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', flex: 1 }}>
          <FilterBar filters={filters} setFilters={setFilters} />
        </div>
        <button
          className="clear-btn"
          style={{ background: '#5cb85c', height: '100%' , marginTop: '15px' }}
          onClick={() => setShowForm(true)}
        >
          Add Log
        </button>
      </div>


      {/* Modal Popup */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Add New Log</h2>
              <button className="modal-close" onClick={() => setShowForm(false)}>✖</button>
            </div>
            <AddLogForm
              onLogAdded={() => console.log('log added')} // optional refresh logic
              onClose={() => setShowForm(false)} // closes modal
            />
          </div>
        </div>
      )}

      <LogList logs={logs} loading={loading} />
    </div>
  );
}
