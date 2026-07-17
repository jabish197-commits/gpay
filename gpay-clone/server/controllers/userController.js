const User = require("../models/User");

exports.searchUsers = async (req, res) => {
  try {
    const query = req.query.query;

    if (!query) {
      return res.json([]);
    }

    const users = await User.find({
      $or: [
        {
          name: {
            $regex: query,
            $options: "i",
          },
        },
        {
          email: {
            $regex: query,
            $options: "i",
          },
        },
      ],
    }).select("name email profilePic");

    res.json(users);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};