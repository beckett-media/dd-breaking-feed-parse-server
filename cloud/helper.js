async function reCalculateItemQuantity(liveBreakId) {
  // fetch all SaleItem based on liveBreakId
  const LiveBreak = Parse.Object.extend('LiveBreak');
  const liveBreak = new LiveBreak();
  liveBreak.id = liveBreakId;

  const querySaleItem = new Parse.Query('SaleItem');
  querySaleItem.equalTo('liveBreak', liveBreak);
  const totalItems = await querySaleItem.select(['quantity']).reduce((previousValue, saleItem) => {
    const quantity = saleItem.get('quantity');
    if (quantity) return previousValue + quantity;
    return previousValue;
  }, 0);

  const queryLiveBreak = new Parse.Query('LiveBreak');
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

async function validateQuantity(liveBreakId, quantity, updateFlag, oldQuantity) {
  const queryLiveBreak = new Parse.Query('LiveBreak');
  const liveBreak = await queryLiveBreak.get(liveBreakId);
  let addedItems = liveBreak.get('addedItems') || 0;
  const slotsAvailable = liveBreak.get('slotsAvailable');
  if (!updateFlag) {
    if (addedItems + quantity > slotsAvailable) throw 'Available slots are less than this quantity';
  } else {
    addedItems -= oldQuantity;
    if (addedItems + quantity > slotsAvailable) throw 'Available slots are less than this quantity';
  }
}

const incrementQuantityByOne = async liveBreakId => {
  const queryLiveBreak = new Parse.Query('LiveBreak');
  const liveBreak = await queryLiveBreak.get(liveBreakId);
  liveBreak.increment('addedItems');
  await liveBreak.save({}, { useMasterKey: true });
};

const decrementQuantityByOne = async liveBreakId => {
  const queryLiveBreak = new Parse.Query('LiveBreak');
  const liveBreak = await queryLiveBreak.get(liveBreakId);
  liveBreak.increment('addedItems', -1);
  await liveBreak.save({}, { useMasterKey: true });
};

const incrementSoldQuantityByOne = async liveBreakId => {
  const queryLiveBreak = new Parse.Query('LiveBreak');
  const liveBreak = await queryLiveBreak.get(liveBreakId);
  liveBreak.increment('soldItems');
  await liveBreak.save({}, { useMasterKey: true });
};

const incrementBuyInSoldQuantityByOne = async liveBreakId => {
  const queryLiveBreak = new Parse.Query('LiveBreak');
  const liveBreak = await queryLiveBreak.get(liveBreakId);
  liveBreak.increment('soldItems');
  liveBreak.increment('soldInBuyIn');
  await liveBreak.save({}, { useMasterKey: true });
};

module.exports = {
  reCalculateItemQuantity,
  validateQuantity,
  incrementQuantityByOne,
  decrementQuantityByOne,
  incrementSoldQuantityByOne,
  incrementBuyInSoldQuantityByOne,
};
