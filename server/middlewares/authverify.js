import jwt from "jsonwebtoken";

const userauth = async (req, res, next) => {
  try {
    let token;

    if (req.cookies?.token) {
      token = req.cookies.token;
    } else if (req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ success: false, message: "not authorised, login again" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.id) {
      return res.status(401).json({ success: false, message: "invalid token" });
    }

    req.user = { _id: decoded.id }; // attach user

    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: error.message });
  }
};

export default userauth;
