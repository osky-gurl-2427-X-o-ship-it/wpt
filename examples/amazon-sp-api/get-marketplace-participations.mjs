import { SellersSpApi } from '@amazon-sp-api-release/amazon-sp-api-sdk-js';

const credentials = {
  clientId: process.env.SP_API_CLIENT_ID,
  clientSecret: process.env.SP_API_CLIENT_SECRET,
  refreshToken: process.env.SP_API_REFRESH_TOKEN
};

async function getMarketplaceParticipations() {
  const missingVariables = [
    ['SP_API_CLIENT_ID', credentials.clientId],
    ['SP_API_CLIENT_SECRET', credentials.clientSecret],
    ['SP_API_REFRESH_TOKEN', credentials.refreshToken]
  ]
    .filter(([, value]) => !value)
    .map(([name]) => name);

  if (missingVariables.length > 0) {
    throw new Error(`Missing required environment variables: ${missingVariables.join(', ')}`);
  }

  const sellersApiClient = new SellersSpApi.ApiClient(
    'https://sellingpartnerapi-na.amazon.com'
  );
  sellersApiClient.enableAutoRetrievalAccessToken(
    credentials.clientId,
    credentials.clientSecret,
    credentials.refreshToken
  );

  const sellersApi = new SellersSpApi.SellersApi(sellersApiClient);
  return sellersApi.getMarketplaceParticipations();
}

getMarketplaceParticipations()
  .then((participations) => {
    console.log(JSON.stringify(participations, null, 2));
  })
  .catch((error) => {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Failed to retrieve marketplace participations:', message);
    process.exitCode = 1;
  });
