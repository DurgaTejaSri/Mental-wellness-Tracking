const quoteModel = require("../models/quoteModel");

// Get all quotes
exports.getAllQuotes = async (req, res) => {
    try {

        const quotes = await quoteModel.getAllQuotes();

        res.status(200).json({
            success: true,
            total: quotes.length,
            quotes
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// Get random quote
exports.getRandomQuote = async (req, res) => {
    try {

        const quote = await quoteModel.getRandomQuote();

        res.status(200).json({
            success: true,
            quote
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// Get quotes by category
exports.getQuotesByCategory = async (req, res) => {
    try {

        const { category } = req.params;

        const quotes = await quoteModel.getQuotesByCategory(category);

        res.status(200).json({
            success: true,
            total: quotes.length,
            quotes
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};