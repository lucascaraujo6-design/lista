function criarMensagem(nome, curso) {
    return `Olá, ${nome}! Você está matriculada no curso de Desenvolvimento de Sistemas.${curso}.`;
}
let nome= "Ana";
let curso= "JavaScript";

console.log(criarMensagem(nome, curso));