import React, { useState } from 'react';
import api from '../services/api';
import '../styles/AddLogForm.css';
import Select from "react-dropdown-select";


interface AddLogFormProps {
  onLogAdded: () => void;
  onClose: () => void; // new prop
}

export default function AddLogForm({ onLogAdded, onClose }: AddLogFormProps) {
  const [form, setForm] = useState({
    level: 'info',
    message: '',
    resourceId: '',
    traceId: '',
    spanId: '',
    commit: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const logData = {
      ...form,
      timestamp: new Date().toISOString()
    };

    try {
      await api.post('/logs', logData);
      onLogAdded();
      onClose(); // close popup
      setForm({
        level: 'info',
        message: '',
        resourceId: '',
        traceId: '',
        spanId: '',
        commit: ''
      });
    } catch (err) {
      console.error(err);
      alert('Failed to add log');
    }
  };

  const options = [
    { value: "error", label: "Error" },
    { value: "warn", label: "Warn" },
    { value: "info", label: "Info" },
    { value: "debug", label: "Debug" }
  ];

  return (
    <form className="add-log-form" onSubmit={handleSubmit}>
      <label>
        Level:
        <Select
          options={options}
          values={options.filter(opt => opt.value === form.level)}
          onChange={vals =>
            setForm(prev => ({ ...prev, level: vals[0].value }))
          }
          style={{ width: "100%", color: "black", backgroundColor: "#e8f0fe", alignItems: "center", display: "flex", justifyContent: "center" }}
          closeOnSelect={true}
        />
      </label>

      <label>
        Message:
        <input type="text" name="message" value={form.message} onChange={handleChange} required />
      </label>

      <label>
        Resource ID:
        <input type="text" name="resourceId" value={form.resourceId} onChange={handleChange} required />
      </label>

      <label>
        Trace ID:
        <input type="text" name="traceId" value={form.traceId} onChange={handleChange} />
      </label>

      <label>
        Span ID:
        <input type="text" name="spanId" value={form.spanId} onChange={handleChange} />
      </label>

      <label>
        Commit:
        <input type="text" name="commit" value={form.commit} onChange={handleChange} />
      </label>

      <button type="submit" className="submit-log-btn">Save Log</button>
    </form>
  );
}
