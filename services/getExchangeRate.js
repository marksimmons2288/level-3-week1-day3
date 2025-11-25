// Base function for API requests
// A UTIL function

const baseUrl = 'https://v6.exchangerate-api.com';

async function getExchangeRateAPI(currencyAbbrev) {
  const endpoint = `${baseUrl}/v6/d6cd3c1ddbfa8e5873dbc932/latest/${currencyAbbrev}`;
  
  try {
    const response = await axios.get(endpoint);

    const data = response.data;

    return {
      success: true,
      data
    };
  } catch (error) {

    return {
      success: false,
      error: error
    };
  }
}



export { getExchangeRateAPI };