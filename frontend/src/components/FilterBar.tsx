import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import '../styles/logviewer.css';

interface Filters {
  message: string;
  level: string[];
  resourceId: string;
  timestamp_start: Date | null;
  timestamp_end: Date | null;
}

interface FilterBarProps {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

export default function FilterBar({ filters, setFilters }: FilterBarProps) {
  const handleChange = (field: keyof Filters, value: any) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({
      message: '',
      level: [],
      resourceId: '',
      timestamp_start: null,
      timestamp_end: null
    });
  };

  const toggleLevel = (level: string) => {
    setFilters(prev => {
      const exists = prev.level.includes(level);
      return {
        ...prev,
        level: exists ? prev.level.filter(l => l !== level) : [...prev.level, level]
      };
    });
  };

  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search message..."
        value={filters.message}
        onChange={(e) => handleChange('message', e.target.value)}
      />
      <input
        type="text"
        placeholder="Resource ID..."
        value={filters.resourceId}
        onChange={(e) => handleChange('resourceId', e.target.value)}
      />

      <div className="filter-levels">
        <span>Levels:</span>
        {['error', 'warn', 'info', 'debug'].map(lvl => (
          <label key={lvl}>
            <input
              type="checkbox"
              checked={filters.level.includes(lvl)}
              onChange={() => toggleLevel(lvl)}
            /> {lvl}
          </label>
        ))}
      </div>

      <DatePicker
        selected={filters.timestamp_start}
        onChange={(date) => handleChange('timestamp_start', date)}
        placeholderText="Start date/time"
        showTimeSelect
        dateFormat="Pp"
      />

      <DatePicker
        selected={filters.timestamp_end}
        onChange={(date) => handleChange('timestamp_end', date)}
        placeholderText="End date/time"
        showTimeSelect
        dateFormat="Pp"
      />

      <button className="clear-btn" onClick={clearFilters}>
        Clear Filters
      </button>
    </div>
  );
}
