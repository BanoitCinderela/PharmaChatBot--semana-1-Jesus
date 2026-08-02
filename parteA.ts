function ehHorarioComercial(hora: number): boolean {

    if (hora < 0 || hora > 23) {
        return false;
    }

 return hora >= 8 && hora < 22;

}

function classificarEstoque(quantidade: number) : string{

    if (quantidade < 0) {
        return "quantidade invalida";
    }
    if(quantidade === 0){
        return "sem estoque";
    }
    if(quantidade <= 5){
        return "estoque baixo";
    }

 return "estoque ok";
}


function classificarReceita (precisaReceita: boolean, receitaAnexada: boolean) : string{

    if(!precisaReceita){
        return "liberado";
    }
    if(receitaAnexada){
        return "liberado com receita";
    }
 return "aguardando receita";

}

function podeReceberCampanha (optIn: boolean, telefoneValido: boolean): boolean{

    if(optIn && telefoneValido){
        return true;
    }
 return false;
}
