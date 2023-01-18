// Example express application adding the parse-server module to expose Parse
// compatible API routes.

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const ParseServer = require('parse-server').ParseServer;
const path = require('path');
const args = process.argv || [];
const test = args.some(arg => arg.includes('jasmine'));
const ParseDashboard = require('parse-dashboard');

console.log(path.join(__dirname, `/.env.${process.env.NODE_ENV}`));
dotenv.config({ path: path.join(__dirname, `/.env.${process.env.NODE_ENV}`) });

const databaseUri = process.env.DATABASE_URI || process.env.MONGODB_URI;

if (!databaseUri) {
  console.log('DATABASE_URI not specified, falling back to localhost.');
}
const config = {
  databaseURI: databaseUri,
  cloud: process.env.CLOUD_CODE_MAIN || __dirname + '/cloud/main.js',
  appId: process.env.APP_ID,
  masterKey: process.env.MASTER_KEY, //Add your master key here. Keep it secret!
  serverURL: process.env.SERVER_URL, // Don't forget to change to https if needed
  publicServerURL: process.env.PUBLIC_SERVER_URL,
  liveQuery: {
    classNames: ['Auction', 'LiveBreak', 'SaleItem', 'ChatMessage'], // List of classes to support for query subscriptions
  },
};
// Client-keys like the javascript key or the .NET key are not necessary with parse-server
// If you wish you require them, you can set them as options in the initialization above:
// javascriptKey, restAPIKey, dotNetKey, clientKey

const app = express();
app.use(
  cors({
    origin: '*',
    allowedHeaders: ['Authorization', 'Content-Type', 'x-auth-token', 'x-app-token'],
  })
);

// Enable CORS
app.use(function (req, res, next) {
  res.header('Access-Control-Allow-Origin', '*');
  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    'authorization'
  );
  next();
});

//const options = { allowInsecureHTTP: true};
const options = {};
const dashboard = new ParseDashboard(
  {
    // Parse Dashboard settings
    apps: [
      {
        serverURL: process.env.SERVER_URL,
        appId: process.env.APP_ID,
        masterKey: process.env.MASTER_KEY,
        appName: process.env.APP_NAME,
      },
    ],
    allowInsecureHTTP: false,
    users: [
      {
        user: process.env.DASHBOARD_USER_NAME,
        pass: process.env.DASHBOARD_USER_PASS,
      },
    ],
  },
  options
);

// Serve static assets from the /public folder
app.use('/public', express.static(path.join(__dirname, '/public')));

// Serve the Parse API on the /parse URL prefix
const mountPath = process.env.PARSE_MOUNT || '/app';
if (!test) {
  const api = new ParseServer(config);
  app.use(mountPath, api);
  app.use('/dashboard', dashboard);
}

// Parse Server plays nicely with the rest of your web routes
app.get('/', function (req, res) {
  res.status(200).send('I dream of being a website.  Please star the parse-server repo on GitHub!');
});

// There will be a test page available on the /test path of your server url
// Remove this before launching your app
app.get('/test', function (req, res) {
  res.sendFile(path.join(__dirname, '/public/test.html'));
});

const port = process.env.PORT || 1337;
if (!test) {
  const httpServer = require('http').createServer(app);
  httpServer.listen(port, function () {
    console.log('parse-server-example running on port ' + port + '.');
  });
  // This will enable the Live Query real-time server
  ParseServer.createLiveQueryServer(httpServer);
}

module.exports = {
  app,
  config,
};
