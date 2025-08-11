function convertCurrency() {
    let money = document.getElementById("money").value;
    let from = document.getElementById("fromCurrency").value;
    let to = document.getElementById("toCurrency").value;

    let result  = money * to / from;
    document.getElementById("result").innerHTML = result;
}