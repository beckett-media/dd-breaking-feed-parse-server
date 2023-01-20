const className = 'Division';

Parse.Cloud.beforeFind(className, async request => {
  request.query.limit(25);
});
