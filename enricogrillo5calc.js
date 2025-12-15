let num1 = parseFloat(prompt("Inserisci il primo numero:"));
let operatore = prompt("Inserisci l'operatore (+, -, *, /):");
let num2 = parseFloat(prompt("Inserisci il secondo numero:"));

let risultato;

switch (operatore) {
    case "+":
        risultato = num1 + num2;
        break;
    case "-":
        risultato = num1 - num2;
        break;
    case "*":
        risultato = num1 * num2;
        break;
    case "/":
        if (num2 === 0) {
            alert("Errore: divisione per zero");
            risultato = null;
        } else {
            risultato = num1 / num2;
        }
        break;
    default:
        alert("Operatore non valido");
        risultato = null;
}

if (risultato !== null) {
    alert("Risultato: " + risultato);
}
