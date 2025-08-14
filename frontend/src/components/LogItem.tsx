import React from 'react';
import { format } from 'date-fns';
import type { LogEntry } from '../hooks/useLogs';
import '../styles/logviewer.css';

interface LogItemProps {
  log: LogEntry;
}

export default function LogItem({ log }: LogItemProps) {
  return (
    <div className={`log-item ${log.level}`}>
      <div className="log-header">
        <strong>{log.level.toUpperCase()}</strong>
        <span>{format(new Date(log.timestamp), 'PPpp')}</span>
      </div>
      <div className="log-message">{log.message}</div>
      <small className="log-meta">
        Resource: {log.resourceId} | Trace: {log.traceId} | Span: {log.spanId} | Commit: {log.commit}
      </small>
    </div>
  );
}
