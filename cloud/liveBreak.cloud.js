const className = 'LiveBreak';

Parse.Cloud.beforeFind(className, async request => {
  if (!request.query.toJSON().limit || request.query.toJSON().limit > 25) {
    request.query.limit(25);
  }
});

// Parse.Cloud.beforeDelete('LiveBreak', async function (request) {
//   let saleItemQuery = new Parse.Query('SaleItem');
//   saleItemQuery.equalTo('liveBreak', request.object);

//   try {
//     const saleItems = await saleItemQuery.find({ useMasterKey: true });
//     // await Parse.Object.destroyAll(saleItems, {
//     //   success: function () {
//     //     console.log('Did successful delete');
//     //   },
//     //   error: function (error) {
//     //     console.error('Error deleting related sale items ' + error.code + ': ' + error.message);
//     //   },
//     //   useMasterKey: true,
//     // });

//     saleItems.forEach(async saleItem => {
//       await saleItem.destroy({ useMasterKey: true });
//     });
//   } catch (error) {
//     console.log(error);
//     throw new Parse.Error(500, 'Error deleting sale items');
//   }
// });
