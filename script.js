const form = document.getElementById("formCalc");
const display = document.getElementById("display");

function adicionar(valor){
  let ultimo = display.value.slice(-1);


  if(["+", "-", "*", "/"].includes(valor)){
    if(display.value === "" || ["+", "-", "*", "/"].includes(ultimo)){
      return;
    }
  }

  display.value += valor;
}

function limparTudo(){
  display.value = "";
}

function apagar(){
  display.value = display.value.slice(0, -1);
}


form.addEventListener("submit", function(e){

  if(display.value === ""){
    display.setCustomValidity("Digite algo para calcular");
  }else{
    display.setCustomValidity("");
  }

  if(!form.checkValidity()){
    return; 
  }

  e.preventDefault();

  try{
    display.value = Function('"use strict";return (' + display.value + ')')();
  }catch{
    display.value = "Erro";
  }
});