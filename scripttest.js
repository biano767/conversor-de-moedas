const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select");
const currencySelectDe = document.querySelector(".currency-select-de");

// Tabela de taxas (em relação ao Real)
const rates = {
    USD: 5.43,
    EUR: 6.35,
    GBP: 7.31,
    BTC: 599188.07,
    BRL: 1
};

// Locales para formatação
const locales = {
    USD: "en-US",
    EUR: "de-DE",
    GBP: "en-GB",
    BTC: "en-US",
    BRL: "pt-BR"
};

// Configuração das moedas (nome + imagem)
const currencyConfig = {
    USD: { name: "Dólar Americano", img: "./assets/Dolar.png" },
    EUR: { name: "Euro", img: "./assets/Euro.png" },
    GBP: { name: "Libra Esterlina", img: "./assets/Libra.png" },
    BTC: { name: "Bitcoin", img: "./assets/Btc.png" },
    BRL: { name: "Real Brasileiro", img: "./assets/Real.png" }
};

// Função para converter valores
function convertValues() {
    const inputCurrencyValue = parseFloat(document.querySelector(".input-currency").value) || 0;
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert");
    const currencyValueConverted = document.querySelector(".currency-value");

    // Passo 1: origem → BRL
    let valueInBRL = inputCurrencyValue * rates[currencySelectDe.value];

    // Passo 2: BRL → destino
    let finalValue = valueInBRL / rates[currencySelect.value];

    // Exibir valor de origem formatado
    currencyValueToConvert.innerHTML = new Intl.NumberFormat(locales[currencySelectDe.value], {
        style: "currency",
        currency: currencySelectDe.value
    }).format(inputCurrencyValue);

    // Exibir valor convertido
    currencyValueConverted.innerHTML = new Intl.NumberFormat(locales[currencySelect.value], {
        style: "currency",
        currency: currencySelect.value
    }).format(finalValue);
}

// Função para trocar nome e imagem das moedas
function changeCurrency() {
    const currencyName = document.getElementById("currency-name");
    const currencyImg = document.querySelector(".currency-img");
    const currencyNameDe = document.getElementById("currency-name-de");
    const currencyImgDe = document.querySelector(".currency-img-de");

    // Atualiza moeda destino
    const dest = currencyConfig[currencySelect.value];
    currencyName.innerHTML = dest.name;
    currencyImg.src = dest.img;

    // Atualiza moeda origem
    const origin = currencyConfig[currencySelectDe.value];
    currencyNameDe.innerHTML = origin.name;
    currencyImgDe.src = origin.img;

    convertValues();
}

// Eventos
currencySelect.addEventListener("change", changeCurrency);
currencySelectDe.addEventListener("change", changeCurrency);
convertButton.addEventListener("click", convertValues);
