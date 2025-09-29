const testValidator = require('../validators/test.validator');

/**
 * Test endpoint
 */
const testEndpoint = async (req, res) => {
  try {
    // Validate request (if needed)
    // await testValidator.validateTestRequest(req.body);
    
    // Return a simple response
    return res.status(200).json({
      success: true,
      message: 'Builder test endpoint working',
      data: {
        timestamp: new Date().toISOString(),
        user: req.user ? { 
          id: req.user.id,
          role: req.user.role
        } : null
      }
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: 'Test failed',
      error: error.message
    });
  }
};

module.exports = {
  testEndpoint
};