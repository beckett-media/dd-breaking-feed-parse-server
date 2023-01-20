const Config = require('parse-server/lib/Config');

Parse.Cloud.define('createSchemas', async () => {
  const schema = await Config.get(process.env.APP_ID).database.loadSchema();
  try {
    await schema.addClassIfNotExists('LiveBreak', {});
  } catch (err) {
    if (err.code === 103) {
      // Class already exists
      console.warn(err.message);
    } else {
      throw err;
    }
  }
  try {
    await schema.addClassIfNotExists('SaleItem', {});
  } catch (err) {
    if (err.code === 103) {
      // Class already exists
      console.warn(err.message);
    } else {
      throw err;
    }
  }
  try {
    await schema.addClassIfNotExists('ChatMessage', {});
  } catch (err) {
    if (err.code === 103) {
      // Class already exists
      console.warn(err.message);
    } else {
      throw err;
    }
  }
  try {
    await schema.addClassIfNotExists('Team', {});
  } catch (err) {
    if (err.code === 103) {
      // Class already exists
      console.warn(err.message);
    } else {
      throw err;
    }
  }
  try {
    await schema.addClassIfNotExists('Division', {});
  } catch (err) {
    if (err.code === 103) {
      // Class already exists
      console.warn(err.message);
    } else {
      throw err;
    }
  }
  try {
    await schema.addClassIfNotExists('addresses', {});
  } catch (err) {
    if (err.code === 103) {
      // Class already exists
      console.warn(err.message);
    } else {
      throw err;
    }
  }

  try {
    await schema.addClassIfNotExists('braintreetransactions', {});
  } catch (err) {
    if (err.code === 103) {
      // Class already exists
      console.warn(err.message);
    } else {
      throw err;
    }
  }

  try {
    await schema.addClassIfNotExists('braintreepaymentmethods', {});
  } catch (err) {
    if (err.code === 103) {
      // Class already exists
      console.warn(err.message);
    } else {
      throw err;
    }
  }

  Parse.Cloud.run('setPermissions');
});

Parse.Cloud.run('createSchemas');

Parse.Cloud.define('setPermissions', async () => {
  const schema = await Config.get(process.env.APP_ID).database.loadSchema();
  await schema.setPermissions('users', {
    get: {},
    find: {},
    count: {},
    create: {},
    update: {},
    delete: {},
    addField: {},
  });
  await schema.setPermissions('LiveBreak', {
    get: {
      '*': true,
    },
    find: {
      '*': true,
    },
    count: {},
    create: {},
    update: {},
    delete: {},
    addField: {},
  });
  await schema.setPermissions('SaleItem', {
    get: {
      '*': true,
    },
    find: {
      '*': true,
    },
    count: {},
    create: {},
    update: {},
    delete: {},
    addField: {},
  });
  await schema.setPermissions('ChatMessage', {
    get: {
      '*': true,
    },
    find: {
      '*': true,
    },
    count: {},
    create: {
      '*': true,
    },
    update: {},
    delete: {},
    addField: {
      '*': true,
    },
  });
  await schema.setPermissions('Team', {
    get: {
      '*': true,
    },
    find: {
      '*': true,
    },
    count: {},
    create: {},
    update: {},
    delete: {},
    addField: {},
  });
  await schema.setPermissions('Division', {
    get: {
      '*': true,
    },
    find: {
      '*': true,
    },
    count: {},
    create: {},
    update: {},
    delete: {},
    addField: {},
  });
  await schema.setPermissions('braintreetransactions', {
    get: {},
    find: {},
    count: {},
    create: {},
    update: {},
    delete: {},
    addField: {},
  });
  await schema.setPermissions('braintreepaymentmethods', {
    get: {},
    find: {},
    count: {},
    create: {},
    update: {},
    delete: {},
    addField: {},
  });
  await schema.setPermissions('addresses', {
    get: {},
    find: {},
    count: {},
    create: {},
    update: {},
    delete: {},
    addField: {},
  });
});

Parse.Cloud.define('asyncFunction', async req => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  req.log.info(req);
  return 'Hi async';
});

Parse.Cloud.beforeSave('Test', () => {
  throw new Parse.Error(9001, 'Saving test objects is not available.');
});
