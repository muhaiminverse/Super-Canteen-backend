const { auth } = require("express-oauth2-jwt-bearer");

const jwtCheck = auth({
  audience: 'super-canteen-api',
  issuerBaseURL: 'https://dev-j5l78iswwr3deppr.us.auth0.com/',
  tokenSigningAlg: 'RS256'
});

module.exports = { jwtCheck };