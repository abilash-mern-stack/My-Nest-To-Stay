const mongoose = require('mongoose');

const metaRegisterSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
}, { collection: 'metaregisters' });  // Specify custom collection name

module.exports = mongoose.model('MetaRegister', metaRegisterSchema);
