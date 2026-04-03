const { validateAuthor, validateBook } = require("../middleware/validate");

router.post("/", validateAuthor, authorController.createAuthor);
router.post("/", validateBook, bookController.createBook);