Parse.Cloud.beforeFind('Division', async request => {
  if (!request.master) {
    request.query.limit(25);
  }
});
