function normalizar(texto: string): string {

 return texto
 .toLowerCase()
 .replace(/[.,!?:;]/g, "");
}

function temPalavra(palavras: string[], palavraChave: string): boolean {
 return palavras.includes(palavraChave);
}


function classificarMensagem(texto: string): string {
 const textoNormalizado = normalizar(texto);
 const palavras = textoNormalizado.split(" ").filter(p => p.length > 0);
 const urgente = ["urgente", "socorro", "emergencia", "emergência"];
 const reclamacao = ["reclamação", "reclamacao", "reclamar", "péssimo", "pessimo", "insatisfeito"];
 const duvidaHorario = ["horário", "horario", "aberto", "funciona", "fecha"];
 const saudacaoPalavras = ["oi", "ola", "olá"];
 const saudacaoExpressoes = ["bom dia", "boa tarde", "boa noite"];
 if (urgente.some(palavra => temPalavra(palavras, palavra))) {
 return "urgente";
 }
 if (reclamacao.some(palavra => temPalavra(palavras, palavra))) {
 return "reclamacao";
 }
 if (duvidaHorario.some(palavra => temPalavra(palavras, palavra))) {
 return "duvida_horario";
 }
 if (saudacaoPalavras.some(palavra => temPalavra(palavras, palavra))) {
 return "saudacao";
 }
 if (saudacaoExpressoes.some(expressao => textoNormalizado.includes(expressao))) {
 return "saudacao";
 }
 return "outro";
}

console.log(classificarMensagem("Oi, tudo bem?"), "-> esperado: saudacao");
console.log(classificarMensagem("Bom dia! Vocês entregam hoje?"), "-> esperado: saudacao");
console.log(classificarMensagem("Boa noite, gostaria de saber sobre um remédio"), "-> esperado: saudacao");
console.log(classificarMensagem("O atendimento de vocês foi ótimo, parabéns!"), "-> esperado: outro (armadilha)");
console.log(classificarMensagem("Preciso de dois produtos para minha mãe"), "-> esperado: outro (armadilha)");
console.log(classificarMensagem("É urgente, minha filha está passando mal, preciso de socorro!"), "-> esperado: urgente");
console.log(classificarMensagem("Isso é um absurdo, péssimo atendimento, urgente!"), "-> esperado: urgente (prioridade)");
console.log(classificarMensagem("Quero reclamar, o produto veio errado e isso está me deixando insatisfeito"), "-> esperado: reclamacao");
console.log(classificarMensagem("Reclamação: horário de vocês está errado no site, corrijam!"), "-> esperado: reclamacao (prioridade)");
console.log(classificarMensagem("Qual o horário de vocês? A loja fecha que horas?"), "-> esperado: duvida_horario");
console.log(classificarMensagem("Oi, qual o horário de vocês?"), "-> esperado: duvida_horario (prioridade)");
console.log(classificarMensagem("OI, BOM DIA, TUDO BEM???"), "-> esperado: saudacao (maiúsculas e pontuação)");
console.log(classificarMensagem(""), "-> esperado: outro (mensagem vazia, borda)");
console.log(classificarMensagem("   "), "-> esperado: outro (só espaços, borda)");