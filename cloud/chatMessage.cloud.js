const Joi = require('joi');
const auth = require('../middlewares/auth');
const className = 'ChatMessage';

Parse.Cloud.beforeSave(className, async request => {
  if (!request.master) {
    auth(request);

    const schema = Joi.object({
      liveBreakId: Joi.string().required(),
      messageType: Joi.string().valid('join', 'left', 'simple-message').required(),
      message: Joi.when('messageType', {
        is: Joi.string().valid('join', 'left'),
        then: Joi.string().valid('').allow(''),
        otherwise: Joi.string().min(1).max(140).required(),
      }),
    });

    const { error } = schema.validate(request.object.toJSON());
    if (error) {
      throw new Error(error.details[0].message);
    }

    const liveBreakQuery = new Parse.Query('LiveBreak');
    const userQuery = new Parse.Query('users');

    const [user] = await Promise.all([
      userQuery.get(request.user._id, { useMasterKey: true }),
      liveBreakQuery
        .get(request.object.get('liveBreakId'), {
          useMasterKey: true,
        })
        .catch(() => {
          throw new Parse.Error(404, 'LiveBreak not found.');
        }),
    ]);

    if (!user.get('username')) {
      throw new Parse.Error(400, 'Username is required for sending message.');
    }

    if (!user.get('profilePicture')) {
      throw new Parse.Error(400, 'Profile picture is required for sending message.');
    }

    request.object.set('userId', request.user._id);
    request.object.set('profilePicture', user.get('profilePicture'));
    request.object.set('username', user.get('username'));
  }
});

Parse.Cloud.beforeFind(className, async request => {
  //if no limit is set, set a default limit
  if (!request.query.toJSON().limit || request.query.toJSON().limit > 25) {
    request.query.limit(25);
  }
});
