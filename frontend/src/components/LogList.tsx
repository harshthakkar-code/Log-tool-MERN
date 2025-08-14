import React from 'react';
import type { LogEntry } from '../hooks/useLogs';
import LogItem from './LogItem';
import '../styles/logviewer.css';

interface LogListProps {
  logs: LogEntry[];
  loading: boolean;
}

export default function LogList({ logs, loading }: LogListProps) {
  if (loading) return <div className="loading">Loading...</div>;
  if (!logs.length) return <div className="no-logs">No logs found</div>;

  return (
    <div className="log-list">
      {logs.map((log, idx) => (
        <LogItem key={idx} log={log} />
      ))}
    </div>
  );
}
