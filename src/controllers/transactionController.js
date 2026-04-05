const Transaction = require("../models/Transaction");

// Create Transaction
const createTransaction = async (req, res) => {
  try {
    const { amount, type, category, date, notes } = req.body;
    if (!amount || !type || !category || !date) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const transaction = await Transaction.create({
      user: req.user._id,
      amount,
      type,
      category,
      date,
      notes,
    });

    res.status(201).json(transaction);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all Transactions for logged-in user
const getTransactions = async (req, res) => {
  try {
    const userId = req.user._id;

    // Read page and limit from query params
    const page = parseInt(req.query.page) || 1; // default page 1
    const limit = parseInt(req.query.limit) || 10; // default 10 items per page
    const skip = (page - 1) * limit;

    // Total count for pagination info
    const total = await Transaction.countDocuments({ user: userId });

    // Fetch transactions with pagination
    const transactions = await Transaction.find({ user: userId })
      .sort({ date: -1 }) // newest first
      .skip(skip)
      .limit(limit);

    res.json({
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      totalTransactions: total,
      transactions,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createTransaction, getTransactions };