import { useEffect, useState } from 'react';
import api from '../services/api';

export interface LogEntry {
  level: string;
  message: string;
  resourceId: string;
  timestamp: string;
  traceId: string;
  spanId: string;
  commit: string;
  metadata?: Record<string, any>;
}

export default function useLogs(filters: any) {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get('/logs', { params: filters })
      .then(res => {
        setLogs(res.data);
      })
      .catch(err => {
        console.error('Error fetching logs', err);
      })
      .finally(() => setLoading(false));
  }, [JSON.stringify(filters)]);

  return { logs, loading };
}
