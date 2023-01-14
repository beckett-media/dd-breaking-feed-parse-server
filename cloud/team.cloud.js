Parse.Cloud.beforeFind('Team', async request => {
  if (!request.master) {
    request.query.limit(25);
  }
});
