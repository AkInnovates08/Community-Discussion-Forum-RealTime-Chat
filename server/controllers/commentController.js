const Comment = require("../models/Comment");

exports.addComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      discussionId: req.params.id,
      userId: req.user.id,
      content: req.body.content
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      discussionId: req.params.id
    })
      .populate("userId", "name");

    res.json(comments);
  } catch (error) {
    res.status(500).json(error);
  }
};