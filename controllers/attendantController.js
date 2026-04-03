const LibraryAttendant = require("../models/LibraryAttendant");

exports.createAttendant = async (req, res) => {
  try {
    const attendant = await LibraryAttendant.create(req.body);

    res.status(201).json({
      message: "Attendant created successfully",
      data: attendant
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAttendants = async (req, res) => {
  try {
    const attendants = await LibraryAttendant.find();

    res.status(200).json({
      message: "Attendants fetched successfully",
      data: attendants
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};