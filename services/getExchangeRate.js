// Base function for API requests
// A UTIL function

const baseUrl = 'https://v6.exchangerate-api.com';

async function makeAPIRequest(endpoint) {
  try {
    const response = await axios.get(endpoint);

    const data = response.data;

    return {
      success: true,
      data: data
    };
  } catch (error) {

    return {
      success: false,
      error: error
    };
  }
}

// Specific functions using the base function
async function getExchangeRateAPI(baseCurrency) {
  const endpoint = `${baseUrl}/v6/d6cd3c1ddbfa8e5873dbc932/latest/${baseCurrency}`;
  return makeAPIRequest(endpoint);
}

export { getExchangeRateAPI };