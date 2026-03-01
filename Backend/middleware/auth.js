import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  let token;

  if (req.headers.authorization) {
    token = req.headers.authorization.split(" ")[1];

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      next();
    } catch (error) {
      return res
        .status(401)
        .json({ success: false, message: "Not authorized" });
    }
  }

  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "No token provided" });
  }
};

export default auth;
