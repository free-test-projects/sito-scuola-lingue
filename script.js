var moduloProva = document.getElementById("prova");

if (moduloProva) {
  moduloProva.onsubmit = function (e) {
    e.preventDefault();

    var nome = document.getElementById("nome").value;
    var tel = document.getElementById("tel").value;
    var mail = document.getElementById("mail").value;
    var lingua = document.getElementById("lingua").value;
    var uscita = document.getElementById("uscita");

    if (nome.length < 3) {
      uscita.innerHTML = "Scrivi nome e cognome";
      return;
    }

    if (tel == "" && mail == "") {
      uscita.innerHTML = "Lascia almeno un recapito";
      return;
    }

    uscita.innerHTML = "Richiesta ricevuta per il corso di " + lingua + ". Ti chiamiamo per fissare la prova.";
  };
}

var carte = document.getElementsByClassName("carta");
for (var i = 0; i < carte.length; i++) {
  carte[i].onmouseover = function () {
    this.style.borderColor = "#e2564a";
  };
  carte[i].onmouseout = function () {
    this.style.borderColor = "#f3eee9";
  };
}
