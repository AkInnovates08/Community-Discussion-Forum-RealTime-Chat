const Discussion = require("../models/Discussion");

exports.createDiscussion = async (req, res) => {
  try {
    const discussion = await Discussion.create({
      title: req.body.title,
      description: req.body.description,
      createdBy: req.user.id
    });

    res.status(201).json(discussion);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getDiscussions = async (req, res) => {
  try {
    const discussions =
      await Discussion.find()
      .populate("createdBy", "name");

    res.json(discussions);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getDiscussionById = async (
  req,
  res
) => {
  try {
    const discussion =
      await Discussion.findById(
        req.params.id
      ).populate("createdBy", "name");

    res.json(discussion);
  } catch (error) {
    res.status(500).json(error);
  }
};