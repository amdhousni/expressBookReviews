const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session');
const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;

const app = express();

app.use(express.json());

app.use("/customer", session({ secret: "fingerprint_customer", resave: true, saveUninitialized: true }));

app.use("/customer/auth/*", function auth(req, res, next) {
  // The JWT is sent in the Authorization header ("Bearer <token>") and is also
  // kept in the session once the customer has logged in.
  const header = req.headers['authorization'];
  const bearerToken = header && header.startsWith('Bearer ') ? header.slice(7) : null;
  const sessionToken = req.session.authorization && req.session.authorization.accessToken;
  const token = bearerToken || sessionToken;

  if (!token) {
    return res.status(403).json({ message: "User not logged in" });
  }

  jwt.verify(token, "access", (err, user) => {
    if (err) {
      return res.status(403).json({ message: "User not authenticated" });
    }
    req.user = user;
    return next();
  });
});

const PORT = process.env.PORT || 5000;

app.use("/customer", customer_routes);
app.use("/", genl_routes);

app.listen(PORT, () => console.log("Server is running"));
