const Book = require("../models/Book");

exports.createBook = async (req, res) => {
  try {
    
    const book = await Book.create(req.body);

    res.status(201).json({
      message: "Book created successfully",
      data: book
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getBooks = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const search = req.query.search || "";

    const skip = (page - 1) * limit;

    const books = await Book.find({
      title: { $regex: search, $options: "i" }
    })
      .populate("authors")
      .skip(skip)
      .limit(limit);

    const total = await Book.countDocuments({
      title: { $regex: search, $options: "i" }
    });

    res.status(200).json({
      page,
      totalPages: Math.ceil(total / limit),
      totalBooks: total,
      data: books
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate("authors")
      .populate("borrowedBy")
      .populate("issuedBy");

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json({
      message: "Book fetched successfully",
      data: book
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: "Book updated successfully",
      data: book
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Book deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.borrowBook = async (req, res) => {
  try {
    const { studentId, attendantId, returnDate } = req.body;

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    if (book.status === "OUT") {
      return res.status(400).json({
        message: "Book is already borrowed"
      });
    }

    book.status = "OUT";
    book.borrowedBy = studentId;
    book.issuedBy = attendantId;
    book.returnDate = returnDate;

    await book.save();

    res.status(200).json({
      message: "Book borrowed successfully",
      data: book
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    if (book.status === "IN") {
      return res.status(400).json({
        message: "Book is already in library"
      });
    }

    book.status = "IN";
    book.borrowedBy = null;
    book.issuedBy = null;
    book.returnDate = null;

    await book.save();

    res.status(200).json({
      message: "Book returned successfully",
      data: book
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOverdueBooks = async (req, res) => {
  try {
    const today = new Date();

    const books = await Book.find({
      status: "OUT",
      returnDate: { $lt: today }
    })
      .populate("authors")
      .populate("borrowedBy")
      .populate("issuedBy");

    res.status(200).json({
      message: "Overdue books fetched successfully",
      data: books
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};exports.getOverdueBooks = async (req, res) => {
  try {
    const today = new Date();

    const books = await Book.find({
      status: "OUT",
      returnDate: { $lt: today }
    })
      .populate("authors")
      .populate("borrowedBy")
      .populate("issuedBy");

    res.status(200).json({
      message: "Overdue books fetched successfully",
      data: books
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};