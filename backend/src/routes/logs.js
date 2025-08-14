const express = require('express');
const router = express.Router();
const { addLog, getLogs } = require('../services/db');
const validateLog = require('../validators/schema');
const applyFilters = require('../utils/filter');

// POST /logs - ingest log
router.post('/', async (req, res) => {
    try {
        const valid = validateLog(req.body);
        if (!valid) {
            return res.status(400).json({ errors: validateLog.errors });
        }
        const newLog = await addLog(req.body);
        res.status(201).json(newLog);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to store log' });
    }
});

router.get('/', async (req, res) => {
    const { message, resourceId, timestamp_start, timestamp_end } = req.query;

    // Ensure level is always an array
    let level = req.query.level || req.query['level[]'];
    if (level && !Array.isArray(level)) {
        level = [level];
    }


    let filteredLogs = await getLogs();;

    if (message) {
        filteredLogs = filteredLogs.filter(log =>
            log.message.toLowerCase().includes(message.toLowerCase())
        );
    }

    if (resourceId) {
        filteredLogs = filteredLogs.filter(log =>
            log.resourceId.toLowerCase().includes(resourceId.toLowerCase())
        );
    }

    if (level && level.length > 0) {
        filteredLogs = filteredLogs.filter(log =>
            level.includes(log.level)
        );
    }

    if (timestamp_start) {
        const start = new Date(timestamp_start);
        filteredLogs = filteredLogs.filter(log => new Date(log.timestamp) >= start);
    }

    if (timestamp_end) {
        const end = new Date(timestamp_end);
        filteredLogs = filteredLogs.filter(log => new Date(log.timestamp) <= end);
    }

    res.json(filteredLogs);
});


module.exports = router;
