const getHealthStatus = (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "house-rent-management-api",
  });
};

module.exports = {
  getHealthStatus,
};
