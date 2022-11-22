// Example express application adding the parse-server module to expose Parse
// compatible API routes.

const express = require('express');
const ParseServer = require('parse-server').ParseServer;
const path = require('path');
const args = process.argv || [];
const test = args.some(arg => arg.includes('jasmine'));
const ParseDashboard = require('parse-dashboard');

const databaseUri = process.env.DATABASE_URI || process.env.MONGODB_URI;

if (!databaseUri) {
  console.log('DATABASE_URI not specified, falling back to localhost.');
}
const config = {
  databaseURI: databaseUri || 'mongodb+srv://breakingadmin:CUU5Ds9mog1u2D0S@due-dilly-breaking-prod.wytqf.mongodb.net/main?retryWrites=true&w=majority',
  cloud: process.env.CLOUD_CODE_MAIN || __dirname + '/cloud/main.js',
  appId: process.env.APP_ID || 'OdXpLV1BM0DHZhcGgNfISEy1',
  masterKey: process.env.MASTER_KEY || 'bfZtXxGqE6S2lsn6EGYRoFXI', //Add your master key here. Keep it secret!
  serverURL:  'https://breaking.duedilly.co/app', // Don't forget to change to https if needed
  publicServerURL: 'https://breaking.duedilly.co/app',
  liveQuery: {
    classNames: ['Auction', 'LiveBreak', 'SaleItem', 'ChatMessage'] // List of classes to support for query subscriptions
  }
};
// Client-keys like the javascript key or the .NET key are not necessary with parse-server
// If you wish you require them, you can set them as options in the initialization above:
// javascriptKey, restAPIKey, dotNetKey, clientKey

const app = express();
//const options = { allowInsecureHTTP: true};
const options = {};
const dashboard = new ParseDashboard({
  // Parse Dashboard settings
  "apps": [{
    "serverURL": "https://breaking.duedilly.co/app",
    "appId": "OdXpLV1BM0DHZhcGgNfISEy1",
    "masterKey": "bfZtXxGqE6S2lsn6EGYRoFXI",
    "appName": "Due Dilly Production"
  }],
  "allowInsecureHTTP": false,
  "users": [
    {
      "user":"dexter",
      "pass":"12345678"
    }
  ]
}, options);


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
