const mongoose = require('mongoose');

const QuestSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  points: { type: Number, required: true },
  category: { type: String, enum: ['Governance', 'Development', 'Marketing', 'Community'], default: 'Community' },
  status: { type: String, enum: ['Open', 'In Progress', 'Completed'], default: 'Open' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Quest', QuestSchema);
