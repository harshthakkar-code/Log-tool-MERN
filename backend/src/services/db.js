const fs = require('fs').promises;
const path = require('path');
const writeFileAtomic = require('write-file-atomic');

const dataPath = path.join(__dirname, '../../data/logs.json');
let logsCache = [];
let writeQueue = Promise.resolve();

// Load logs on startup
(async function init() {
  try {
    const data = await fs.readFile(dataPath, 'utf-8');
    logsCache = JSON.parse(data);
  } catch (err) {
    if (err.code === 'ENOENT') {
      await fs.writeFile(dataPath, JSON.stringify([]));
      logsCache = [];
    } else {
      console.error('Error reading logs.json:', err);
    }
  }
})();

async function saveLogs() {
  writeQueue = writeQueue.then(async () => {
    await writeFileAtomic(dataPath, JSON.stringify(logsCache, null, 2));
  });
  return writeQueue;
}

async function addLog(log) {
  logsCache.push(log);
  await saveLogs();
  return log;
}

async function getLogs() {
  return logsCache;
}

module.exports = { addLog, getLogs };
