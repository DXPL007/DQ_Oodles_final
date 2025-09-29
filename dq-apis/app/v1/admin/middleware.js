const express = require("express");
const middleware = express.Router();
const jwt = require("jsonwebtoken");
const i18next = require("@app/v1/i18n");
const { User, sequelize } = require("@app/models");

middleware.use(async (req, res, next) => {
  try {
    const { authorization } = req.headers;

    if (!authorization) {
      return res
        .status(401)
        .send({ message: i18next.t("auth.unauthorizedAccess"), error: true });
    }

    // removed the Bearer if present
    const token = authorization.startsWith("Bearer ")
      ? authorization.split(" ")[1]
      : authorization;

    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_TOKEN_SECRET
    );

    if (decoded && decoded.userId) {
      const user = await User.findOne({
        where: { id: decoded.userId },
      });

      if (!user) {
        return res
          .status(401)
          .send({ message: i18next.t("auth.unauthorizedAccess"), error: true });
      }

	  req.headers.user_id = decoded.userId
      return next();
    }

    return res
      .status(401)
      .send({ message: i18next.t("auth.unauthorizedAccess"), error: true });
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return res
        .status(401)
        .send({ message: i18next.t("auth.tokenExpired"), error: true });
    } else if (error instanceof jwt.JsonWebTokenError) {
      return res
        .status(401)
        .send({ message: i18next.t("auth.invalidToken"), error: true });
    } else {
      return res
        .status(500)
        .send({ message: i18next.t("auth.internalServerError"), error: true });
    }
  }
});

module.exports = middleware;
