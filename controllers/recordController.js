const Record = require("../models/Record");

exports.createRecord = async (req, res) => {
  const record = new Record({
    ...req.body,
    createdBy: req.user.id
  });
  await record.save();
  res.json(record);
};

exports.getRecords = async (req, res) => {
  const records = await Record.find();
  res.json(records);
};

exports.deleteRecord = async (req, res) => {
  await Record.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};