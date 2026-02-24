function myFunction() {
  var txt;
  if (confirm("Têm certeza que quer submeter?")) {
    txt = "Você submeteu o formulário!";
  } else {
    txt = "Você cancelou o envio do formulário!";
  }
  document.getElementById("demo").innerHTML = txt;
}