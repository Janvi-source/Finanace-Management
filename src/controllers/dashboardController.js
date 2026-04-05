const Transaction = require("../models/Transaction");

// Get summary for logged-in user
const getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    const transactions = await Transaction.find({ user: userId });

    const totalIncome = transactions
      .filter(t => t.type === "income")
      .reduce((acc, t) => acc + t.amount, 0);

    const totalExpense = transactions
      .filter(t => t.type === "expense")
      .reduce((acc, t) => acc + t.amount, 0);

    const netBalance = totalIncome - totalExpense;

    const categoryTotals = transactions.reduce((acc, t) => {
      if (!acc[t.category]) acc[t.category] = 0;
      acc[t.category] += t.amount;
      return acc;
    }, {});

    res.json({
      totalIncome,
      totalExpense,
      netBalance,
      categoryTotals,
      recentTransactions: transactions.slice(-5).reverse(), // last 5
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getDashboardSummary };