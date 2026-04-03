const Record = require("../models/Record");

const summary = async (req, res) => {
  const records = await Record.find();

  let income = 0;
  let expense = 0;

  records.forEach(r => {
    if (r.type === "income") income += r.amount;
    else expense += r.amount;
  });

  res.json({
    totalIncome: income,
    totalExpense: expense,
    balance: income - expense
  });
};

module.exports = { summary };