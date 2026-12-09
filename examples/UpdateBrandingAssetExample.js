let BlockChyp = require('@blockchyp/blockchyp-js');


let client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

client.updateBrandingAsset({
  mediaId: '<MEDIA ID>',
  padded: true,
  ordinal: 10,
  startDate: '01/06/2021',
  startTime: '14:00',
  endDate: '11/05/2024',
  endTime: '16:00',
  notes: 'Test Branding Asset',
  preview: false,
  enabled: true,
})
.then(function (response) {
    console.log('Response: ' + JSON.stringify(response.data))
  })
  .catch(function (error) {
    console.log(error)
  });
