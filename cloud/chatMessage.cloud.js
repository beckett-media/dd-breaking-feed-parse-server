const Joi = require('joi');
const auth = require('../middlewares/auth');

Parse.Cloud.beforeSave('ChatMessage', async request => {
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

    request.object.set('liveBreak', {
      __type: 'Pointer',
      className: 'LiveBreak',
      objectId: request.object.get('liveBreakId'),
    });
    request.object.set('userId', request.user._id);
    request.object.set('profilePicture', user.get('profilePicture'));
    request.object.set('username', user.get('username'));
  }
});

Parse.Cloud.beforeFind('ChatMessage', async request => {
  if (!request.master) {
    request.query.limit(25);
  }
});
