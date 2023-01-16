const Joi = require('joi');

Parse.Cloud.beforeSave('ChatMessage', async request => {
  const schema = Joi.object({
    username: Joi.string().required(),
    userId: Joi.string().required(),
    liveBreak: Joi.string().required(),
    profilePicture: Joi.string()
      .regex(/^[A-Za-z0-9\-\._~:\/\?#\[\]@!$&'\(\)\*\+,;\=\.]+(\.png)$/)
      .message('Invalid image URL. Remember that we are only accepting PNG images.')
      .required(),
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

  const liveBreak = new Parse.Object('LiveBreak');
  liveBreak.id = request.object.get('liveBreak');
  request.object.set('liveBreak', liveBreak);
});

Parse.Cloud.beforeFind('ChatMessage', async request => {
  if (!request.master) {
    request.query.limit(25);
  }
});
