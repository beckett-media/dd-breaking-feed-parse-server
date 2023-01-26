const className = 'Team';

Parse.Cloud.beforeFind(className, async request => {
  // if no limit is set, set a default limit of 25 items but allow master key to override
  if (!request.query.toJSON().limit || request.query.toJSON().limit > 25) {
    request.query.limit(25);
  }
});
