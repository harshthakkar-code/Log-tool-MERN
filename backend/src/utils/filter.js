function applyFilters(logs, query) {
  let result = [...logs];

  if (query.level) {
    const levels = query.level.split(',').map(l => l.toLowerCase());
    result = result.filter(log => levels.includes(log.level.toLowerCase()));
  }

  if (query.message) {
    const search = query.message.toLowerCase();
    result = result.filter(log => log.message.toLowerCase().includes(search));
  }

  if (query.resourceId) {
    const resId = query.resourceId.toLowerCase();
    result = result.filter(log => log.resourceId.toLowerCase().includes(resId));
  }

  if (query.timestamp_start) {
    const start = new Date(query.timestamp_start);
    result = result.filter(log => new Date(log.timestamp) >= start);
  }

  if (query.timestamp_end) {
    const end = new Date(query.timestamp_end);
    result = result.filter(log => new Date(log.timestamp) <= end);
  }

  if (query.traceId) {
    result = result.filter(log => log.traceId === query.traceId);
  }

  if (query.spanId) {
    result = result.filter(log => log.spanId === query.spanId);
  }

  if (query.commit) {
    result = result.filter(log => log.commit === query.commit);
  }

  // Reverse chronological
  result.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  return result;
}

module.exports = applyFilters;
