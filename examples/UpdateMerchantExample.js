let BlockChyp = require('@blockchyp/blockchyp-js');


let client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

client.updateMerchant({
  merchantId: '<MERCHANT ID>',
  test: true,
  dbaName: 'Test Merchant',
  companyName: 'Test Merchant',
  billingAddress: {
    address1: '1060 West Addison',
    city: 'Chicago',
    stateOrProvince: 'IL',
    postalCode: '60613',
  },
})
.then(function (response) {
    console.log('Response: ' + JSON.stringify(response.data))
  })
  .catch(function (error) {
    console.log(error)
  });
