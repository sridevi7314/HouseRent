const createSuccessResponse = (message, data = null) => ({
  success: true,
  message,
  data,
});

const createErrorResponse = (message, data = null) => ({
  success: false,
  message,
  data,
});

module.exports = {
  createSuccessResponse,
  createErrorResponse,
};
