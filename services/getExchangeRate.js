// Base function for API requests
// A UTIL function

const baseUrl = 'https://v6.exchangerate-api.com/';

async function makeAPIRequest(endpoint) {
  try {
    const response = await axios.get(endpoint);

    const data = await response.data;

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
  const endpoint = `${baseUrl}/v6/latest${baseCurrency}`;
  return makeAPIRequest(endpoint);
}