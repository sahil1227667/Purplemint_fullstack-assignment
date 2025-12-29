const asyncHandler = require('express-async-handler');

// @desc    Simulate AI Analysis
// @route   POST /api/ai/analyze
// @access  Private
const analyzeText = asyncHandler(async (req, res) => {
  const { text } = req.body;

  // 1. Simulate a 2-second delay (as if AI is thinking)
  await new Promise(resolve => setTimeout(resolve, 2000));

  // 2. Return dummy data (Summary + Tags)
  res.status(200).json({
    summary: `AI Analysis Result: The user data indicates stable engagement. Action recommended based on recent activity.`,
    tags: ['#Urgent', '#Review', '#Security', '#Compliance']
  });
});

module.exports = { analyzeText };