
const Session = require('../models/session.model');

// Get all sessions of logged-in user
exports.getAllSessions = async (req, res) => {
  try {
    const userId = req.user._id;

    const sessions = await Session.find({ owner: userId })
      .populate('owner', 'username')
      .sort({ createdAt: -1 });

    return res.status(200).json(sessions);

  } catch (error) {
    return res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};

// Get single session
exports.getSessionById = async (req, res) => {
  try {
    const sessionId = req.params.id;

    const session = await Session.findOne({
      _id: sessionId,
      owner: req.user._id
    }).populate('owner', 'username');

    if (!session) {
      return res.status(404).json({
        message: 'Session not found'
      });
    }

    return res.status(200).json(session);

  } catch (error) {
    return res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};

// Create session
exports.createSession = async (req, res) => {
  try {
    const { programmingLanguage, topic, duration } = req.body;

    const durationNumber = Number(duration);

    if (
      !programmingLanguage?.trim() ||
      !topic?.trim() ||
      duration === undefined ||
      duration === null ||
      duration === '' ||
      !Number.isInteger(durationNumber) ||
      durationNumber < 1
    ) {
      return res.status(400).json({
        message: 'Please enter valid session details and duration in minutes'
      });
    }

    const session = await Session.create({
      owner: req.user._id,
      programmingLanguage: programmingLanguage.trim(),
      topic: topic.trim(),
      duration: durationNumber
    });

    console.log('Session created:', session);

    return res.status(201).json({
      message: 'Session created successfully',
      session
    });

  } catch (error) {
    return res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};

// Update session
exports.updateSession = async (req, res) => {
  try {
    const { id } = req.params;
    const { programmingLanguage, topic, duration } = req.body;

    const durationNumber = Number(duration);

    if (
      !programmingLanguage?.trim() ||
      !topic?.trim() ||
      duration === undefined ||
      duration === null ||
      duration === '' ||
      !Number.isInteger(durationNumber) ||
      durationNumber < 1
    ) {
      return res.status(400).json({
        message: 'Please enter valid session details and duration in minutes'
      });
    }

    const session = await Session.findOneAndUpdate(
      {
        _id: id,
        owner: req.user._id
      },
      {
        programmingLanguage: programmingLanguage.trim(),
        topic: topic.trim(),
        duration: durationNumber
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!session) {
      return res.status(404).json({
        message: 'Session not found'
      });
    }

    return res.status(200).json({
      message: 'Session updated successfully',
      session
    });

  } catch (error) {
    return res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};

// Delete session
exports.deleteSession = async (req, res) => {
  try {
    const { id } = req.params;

    const session = await Session.findOneAndDelete({
      _id: id,
      owner: req.user._id
    });

    if (!session) {
      return res.status(404).json({
        message: 'Session not found'
      });
    }

    return res.status(200).json({
      message: 'Session deleted successfully'
    });

  } catch (error) {
    return res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};
