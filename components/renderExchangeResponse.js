function renderExchangeResponse(apiResponse, contentElement) {
  
  if (apiResponse.success) {
    // Display the conversion rates
    const listItems = {
      country :
    }

    contentElement.innerHTML = `
      <div class="card" style="width: 18rem;">
        <div class=""card-body">
          <h5 class="card-title">Base Currency: ${baseCurrency}</h5>
          <ul class="list-group list-group-flush">
            ${listItems}
          </ul>
        </div>
      </div>
      `;
  } else {
    // Display the error message
    const { error } = apiResponse;

    contentElement.innerHTML = `
      <h2 class="text-danger">The API failed because: ${error.message}</h2>
    `;
  }
}

export default renderExchangeResponse;