export const notFoundMiddleware = (req, res) => {
  res.status(404).json({
    message: `THe requested url: ${req.method} ${req.method} ${req.path} not found on this server`,
  });
};
