//Accessing the dropdowns:
const fromDropDown = document.getElementById("from-currency-select");
const toDropDown = document.getElementById("to-currency-select");
const exchangeBtn = document.getElementById("exchange-button");
const convertBtn = document.getElementById("convert-button");

//For Fetching The Latest Currencies:
async function currencyList() {
  try {
    const response = await fetch("https://api.frankfurter.dev/v1/currencies");
    const data = await response.json();
    console.log(data);
    //Create a dropdown from the fetched data:
    for (const currency in data) {
      const option = document.createElement("option");
      option.value = currency;
      option.text = `${currency} - ${data[currency]}`;
      fromDropDown.add(option);
    }
    //Create a dropdown from the fetched data:
    for (const currency in data) {
      const option = document.createElement("option");
      option.value = currency;
      option.text = `${currency} - ${data[currency]}`;
      toDropDown.add(option);
    }
    //Setting up the default value:
    fromDropDown.value = "USD";
    fromDropDown.text = "USD - United States Dollar";
    toDropDown.value = "GBP";
    toDropDown.text = "GBP - British Pound";
  } catch (error) {
    console.error("API call failed:", error);
  }
}
currencyList();

//For Exchanging The Selected Values:
exchangeBtn.addEventListener("click", () => {
  exchangeValues();
});
function exchangeValues() {
  // Store current selected indices
  const fromSelectedIndex = fromDropDown.selectedIndex;
  const toSelectedIndex = toDropDown.selectedIndex;

  // Swap the selected indices
  fromDropDown.selectedIndex = toSelectedIndex;
  toDropDown.selectedIndex = fromSelectedIndex;

  // For logging (optional)
  const fromSelectedKey = fromDropDown.value;
  const fromSelectedValue =
    fromDropDown.options[fromDropDown.selectedIndex].text;
  const toSelectedKey = toDropDown.value;
  const toSelectedValue = toDropDown.options[toDropDown.selectedIndex].text;

  console.log("From key:", fromSelectedKey);
  console.log("From value:", fromSelectedValue);
  console.log("To key:", toSelectedKey);
  console.log("To value:", toSelectedValue);
}

//For converting the currency value:
convertBtn.addEventListener("click", () => {
  convertCurrency();
});
async function convertCurrency() {
  try {
    const amount = document.getElementById("amount").value;
    if (amount.length != 0) {
      const api = `https://api.frankfurter.dev/v1/latest?amount=${amount}&from=${fromDropDown.value}&to=${toDropDown.value}`;
      const response = await fetch(api);
      const data = await response.json();
      console.log(data);

      //Access the dom elements:
      document.getElementById("resultBase").textContent = toDropDown.value;
      document.getElementById("resultValue").textContent =
        data.rates[toDropDown.value];

      const mainContainer = document.getElementById("mainContainer");
      const resultContainer = document.getElementById("resultContainer");

      //CSS Fixes:
      mainContainer.classList.remove("h-[85vh]", "lg:h-[80vh]");
      mainContainer.classList.add("h-[98vh]", "lg:h-[92vh]");
      resultContainer.classList.remove("hidden");
    } else {
      alert("Please provide a valid amount.");
    }
  } catch (error) {
    console.error(error);
  }
}
