const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const ajv = new Ajv();
addFormats(ajv); // enable formats like "date-time"

const logSchema = {
  type: 'object',
  properties: {
    level: { type: 'string', enum: ['error', 'warn', 'info', 'debug'] },
    message: { type: 'string' },
    resourceId: { type: 'string' },
    timestamp: { type: 'string', format: 'date-time' }, // now works
    traceId: { type: 'string' },
    spanId: { type: 'string' },
    commit: { type: 'string' },
    metadata: { type: 'object' }
  },
  required: [
    'level',
    'message',
    'resourceId',
    'timestamp',
    'traceId',
    'spanId',
    'commit',
    // 'metadata'
  ],
  additionalProperties: true
};

const validate = ajv.compile(logSchema);

module.exports = validate;
