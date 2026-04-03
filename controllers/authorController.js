const Author = require("../models/Author");

exports.createAuthor = async (req, res) => {
  try {
    const author = await Author.create(req.body);

    res.status(201).json({
      message: "Author created successfully",
      data: author
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getAuthors = async (req, res) => {
  try {
    const authors = await Author.find();

    res.status(200).json({
      message: "Authors fetched successfully",
      data: authors
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getAuthor = async (req, res) => {
  try {
    const authorId = req.params.id;

    const author = await Author.findById(authorId);

    if (!author) {
      return res.status(404).json({
        message: "Author not found"
      });
    }

    res.status(200).json({
      message: "Author fetched successfully",
      data: author
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.updateAuthor = async (req, res) => {
  try {
    const authorId = req.params.id;

    const updatedAuthor = await Author.findByIdAndUpdate(
      authorId,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedAuthor) {
      return res.status(404).json({
        message: "Author not found"
      });
    }

    res.status(200).json({
      message: "Author updated successfully",
      data: updatedAuthor
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.deleteAuthor = async (req, res) => {
  try {
    const authorId = req.params.id;

    const deletedAuthor = await Author.findByIdAndDelete(authorId);

    if (!deletedAuthor) {
      return res.status(404).json({
        message: "Author not found"
      });
    }

    res.status(200).json({
      message: "Author deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};