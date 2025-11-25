
const content = document.getElementById("content");

function renderExchangeResponse(apiResponse) {
  if (apiResponse.success) {
    // Display the pokemon name
    const baseCurrency = apiResponse.data.base_code;
    const conversionRates = apiResponse.data.conversion_rates;

    const listItems = Object.entries(conversionRates) 
      .map(([baseCurrency, conversionRates]) => {
        return `<li class = list-group-item>${baseCurrency} : ${conversionRates}</li>`;
      
       })
       .join("");

      content.innerHTML = `
      <div class="card" style="width: 18rem;">
        <div class="card-body">
          <h5 class="card-title"> Base_Code: ${baseCurrency}</h5>
          <ul class="list-group list-group-flush">
            ${listItems}
          </ul>
        </div>
      </div>
    `;
  } else {
    // Display the error message
    const { error } = apiResponse;

    content.innerHTML = `
      <h2 class="text-danger">The API failed because: ${error.message}</h2>
    `;
  }
}

export default renderExchangeResponse;