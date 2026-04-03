// middleware/validate.js
exports.validateAuthor = (req, res, next) => {
  if (!req.body.name || req.body.name.trim() === "") {
    return res.status(400).json({ message: "Author name is required" });
  }
  next();
};

exports.validateBook = (req, res, next) => {
  const { title, isbn, authors } = req.body;
  if (!title || !isbn || !authors || authors.length === 0) {
    return res.status(400).json({ message: "Title, ISBN, and at least one author are required" });
  }
  next();
};