const { reCalculateItemQuantity, validateQuantity } = require('./helper');

// Parse.Cloud.beforeSave('SaleItem', async function (request, res) {
//   if (!request.original) {
//     await validateQuantity(
//       request.object.get('liveBreak').id,
//       request.object.get('quantity'),
//       false
//     );
//   } else if (request.original.get('quantity') !== request.object.get('quantity')) {
//     await validateQuantity(
//       request.object.get('liveBreak').id,
//       request.object.get('quantity'),
//       true,
//       request.original.get('quantity')
//     );
//   }
// });

Parse.Cloud.afterSave('SaleItem', async function (request) {
  if (!request.original) {
    await reCalculateItemQuantity(request.object.get('liveBreak').id);
  } else if (request.original.get('quantity') !== request.object.get('quantity')) {
    await reCalculateItemQuantity(request.object.get('liveBreak').id);
  }
});

Parse.Cloud.afterDelete('SaleItem', async function (request) {
  await reCalculateItemQuantity(request.object.get('liveBreak').id);
});
