// --- 1. Variáveis e Dados de Entrada ---
// Criamos uma lista (Array) de objetos para testar vários casos e usar o Laço de Repetição
let listaDeHerois = [
    { nome: "Guerreiro Z", xp: 500 },    // Teste Ferro
    { nome: "Ninja Oculto", xp: 1500 },  // Teste Bronze
    { nome: "Mago Supremo", xp: 9500 },  // Teste Imortal
    { nome: "Deus da Guerra", xp: 12000 } // Teste Radiante
];

// --- 2. Laços de Repetição ---
// O 'for' percorre cada herói da nossa lista
for (let i = 0; i < listaDeHerois.length; i++) {
    
    // Extraindo variáveis para facilitar o uso dentro do loop
    let nome = listaDeHerois[i].nome;
    let xp = listaDeHerois[i].xp;
    let nivel = "";

    // --- 3. Estruturas de Decisão e Operadores ---
    if (xp < 1000) {
        nivel = "Ferro";
    } else if (xp >= 1001 && xp <= 2000) {
        nivel = "Bronze";
    } else if (xp >= 2001 && xp <= 5000) {
        nivel = "Prata";
    } else if (xp >= 5001 && xp <= 7000) {
        nivel = "Ouro";
    } else if (xp >= 7001 && xp <= 8000) {
        nivel = "Platina";
    } else if (xp >= 8001 && xp <= 9000) {
        nivel = "Ascendente";
    } else if (xp >= 9001 && xp <= 10000) {
        nivel = "Imortal";
    } else {
        // Se for maior ou igual a 10.001
        nivel = "Radiante";
    }

    // --- 4. Saída ---
    console.log(`O Herói de nome **${nome}** está no nível de **${nivel}**`);
}
