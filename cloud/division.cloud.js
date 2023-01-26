const className = 'Division';

Parse.Cloud.beforeFind(className, async request => {
  if (!request.query.toJSON().limit || request.query.toJSON().limit > 25) {
    request.query.limit(25);
  }
});
