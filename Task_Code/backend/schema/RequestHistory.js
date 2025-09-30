const { EntitySchema } = require('@mikro-orm/core');

const RequestHistory = new EntitySchema({
  name: 'RequestHistory',
  properties: {
    _id: { type: 'ObjectId', primary: true },
    method: { type: 'string' },
    url: { type: 'string' },
    body: { type: 'json', nullable: true },
    headers: { type: 'json', nullable: true },
    status: { type: 'number' },
    createdAt: { type: 'Date', onCreate: () => new Date() },
  },
});

module.exports = { RequestHistory };
