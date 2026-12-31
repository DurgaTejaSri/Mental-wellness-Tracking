const db = require("../config/db");

// Get all quotes
exports.getAllQuotes = () => {
    return new Promise((resolve, reject) => {
        db.query(
            `SELECT quote_id, quote, author, category
             FROM quotes
             ORDER BY quote_id`,
            (err, results) => {
                if (err) return reject(err);
                resolve(results);
            }
        );
    });
};

// Get random quote
exports.getRandomQuote = () => {
    return new Promise((resolve, reject) => {
        db.query(
            `SELECT quote_id, quote, author, category
             FROM quotes
             ORDER BY RAND()
             LIMIT 1`,
            (err, results) => {
                if (err) return reject(err);
                resolve(results[0]);
            }
        );
    });
};

// Get quotes by category
exports.getQuotesByCategory = (category) => {
    return new Promise((resolve, reject) => {
        db.query(
            `SELECT quote_id, quote, author, category
             FROM quotes
             WHERE category = ?`,
            [category],
            (err, results) => {
                if (err) return reject(err);
                resolve(results);
            }
        );
    });
};