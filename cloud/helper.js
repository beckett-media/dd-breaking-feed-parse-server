async function reCalculateItemQuantity(liveBreakId) {
  // fetch all SaleItem based on liveBreakId
  let LiveBreak = Parse.Object.extend('LiveBreak');
  let liveBreak = new LiveBreak();
  liveBreak.id = liveBreakId;

  let querySaleItem = new Parse.Query('SaleItem');
  querySaleItem.equalTo('liveBreak', liveBreak);
  let totalItems = await querySaleItem.select(['quantity']).reduce((previousValue, saleItem) => {
    const quantity = saleItem.get('quantity');
    if (quantity) return previousValue + quantity;
    return previousValue;
  }, 0);

  let queryLiveBreak = new Parse.Query('LiveBreak');
  queryLiveBreak.get(liveBreakId).then(
    function (liveBreak) {
      liveBreak.set('addedItems', totalItems);
      liveBreak.save();
    },
    function (error) {
      throw 'Got an error ' + error.code + ' : ' + error.message;
    }
  );
}

module.exports = {
  reCalculateItemQuantity,
};
