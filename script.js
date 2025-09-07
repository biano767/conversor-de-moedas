const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select");
const currencySelectDe = document.querySelector(".currency-select-de");

const locales = {
    USD: "en-US", EUR: "de-DE", GBP: "en-GB", BTC: "en-US", BRL: "pt-BR"
};

const currencyConfig = {
    USD: { name: "Dólar Americano", img: "./assets/Dolar.png" },
    EUR: { name: "Euro", img: "./assets/Euro.png" },
    GBP: { name: "Libra Esterlina", img: "./assets/Libra.png" },
    BTC: { name: "Bitcoin", img: "./assets/Btc.png" },
    BRL: { name: "Real Brasileiro", img: "./assets/Real.png" }
};

async function convertValues() {
    const inputCurrencyValue = parseFloat(document.querySelector(".input-currency").value) || 0;
    const displayOrig = document.querySelector(".currency-value-to-convert");
    const displayConv = document.querySelector(".currency-value");

    // Formatar valor de origem
    displayOrig.innerHTML = new Intl.NumberFormat(locales[currencySelectDe.value], {
        style: "currency", currency: currencySelectDe.value
    }).format(inputCurrencyValue);

    // Se orig = dest, exibe mesmo valor
    if (currencySelectDe.value === currencySelect.value) {
        displayConv.innerHTML = displayOrig.innerHTML;
        return;
    }

    // Buscar taxa na API Frankfurter
    const endpoint = `https://api.frankfurter.dev/v1/latest?base=${currencySelectDe.value}&symbols=${currencySelect.value}`;

    try {
        const res = await fetch(endpoint);
        const json = await res.json();
        const rate = json.rates[currencySelect.value];

        const finalValue = inputCurrencyValue * rate;
        displayConv.innerHTML = new Intl.NumberFormat(locales[currencySelect.value], {
            style: "currency", currency: currencySelect.value
        }).format(finalValue);

    } catch (err) {
        console.error("Erro ao obter taxa:", err);
        displayConv.innerHTML = "Erro ao converter";
    }
}

function changeCurrency() {
    const currencyName = document.getElementById("currency-name");
    const currencyImg = document.querySelector(".currency-img");
    const currencyNameDe = document.getElementById("currency-name-de");
    const currencyImgDe = document.querySelector(".currency-img-de");

    const dest = currencyConfig[currencySelect.value];
    currencyName.innerHTML = dest.name;
    currencyImg.src = dest.img;

    const origin = currencyConfig[currencySelectDe.value];
    currencyNameDe.innerHTML = origin.name;
    currencyImgDe.src = origin.img;

    convertValues();
}

currencySelect.addEventListener("change", changeCurrency);
currencySelectDe.addEventListener("change", changeCurrency);
convertButton.addEventListener("click", convertValues);
