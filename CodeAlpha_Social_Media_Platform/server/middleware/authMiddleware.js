const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET;

module.exports = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "No token" });

  const token = header.startsWith("Bearer ")
    ? header.split(" ")[1]
    : header;

  try {
    const data = jwt.verify(token, SECRET);
    req.userId = data.id;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
};
