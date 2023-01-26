const className = 'SaleItem';
const {
  incrementQuantityByOne,
  decrementQuantityByOne,
  incrementSoldQuantityByOne,
  incrementBuyInSoldQuantityByOne,
} = require('./helper');

Parse.Cloud.beforeFind(className, async request => {
  if (!request.query.toJSON().limit || request.query.toJSON().limit > 25) {
    request.query.limit(25);
  }
});

Parse.Cloud.afterSave('SaleItem', async function (request) {
  if (!request.original) {
    await incrementQuantityByOne(request.object.get('liveBreak').id);
  } else if (
    request.original.get('sold') === false &&
    request.object.get('sold') === true &&
    request.object.get('soldInBuyIn') === false
  ) {
    await incrementSoldQuantityByOne(request.object.get('liveBreak').id);
  } else if (
    request.original.get('sold') === false &&
    request.object.get('sold') === true &&
    request.object.get('soldInBuyIn') === true
  ) {
    await incrementBuyInSoldQuantityByOne(request.object.get('liveBreak').id);
  }
});

Parse.Cloud.afterDelete('SaleItem', async function (request) {
  await decrementQuantityByOne(request.object.get('liveBreak').id);
});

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
