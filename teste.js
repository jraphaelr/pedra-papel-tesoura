
let escolhaJogador
let pontosJogador = 0
let pontosComputador = 0
let rodadaAtual = 1

const placarJogador = document.querySelector("#pontosHum")
const placarRobo = document.querySelector("#pontosRobo")
const rodada = document.querySelector("#numRodada")

const img1 = document.querySelector("#containerPedraHum img")
const img2 = document.querySelector("#containerPapelHum img")
const img3 = document.querySelector("#containerTesouraHum img")


// Cliques

const jogarPedra = document.querySelector("#containerPedraHum");
jogarPedra.addEventListener("click", () => {

    if (img2.className === "novaRodada"){
        
        return

    } else {
  
        escolhaJogador = "Pedra"
        playGame()

    }


});

const jogarPapel = document.querySelector("#containerPapelHum");

jogarPapel.addEventListener("click", () => {
  
    if (img2.className === "novaRodada"){
        
        novaRodada()

    } else {
  
        escolhaJogador = "Papel"
        playGame()

    }

});

const jogarTesoura = document.querySelector("#containerTesouraHum");
jogarTesoura.addEventListener("click", () => {


    if (img2.className === "novaRodada"){
        
        return

    } else {
  
        escolhaJogador = "Tesoura"
        playGame()

    }

});



function novaRodada(){

    if (pontosJogador + pontosComputador === 5 || pontosJogador === 3 || pontosComputador ===3){
        fimDoJogo()
    } else{


    img1.src = `/images/PedraHum.png`
    img2.src = "./images/PapelHum.png"
    img3.src = `/images/TesouraHum.png`

    img2.className = ""

    if (rodada.textContent !== "Empate" && rodadaAtual !== 5) {
        rodadaAtual++;
    }

    rodada.textContent = `Rodada ${rodadaAtual} de 5`;
}

}

function fimDoJogo(){

    if (pontosJogador > pontosComputador){
                
        img1.src = `/images/TesouraHum.png`
        img2.src = "./images/humanoGanhador.png"
        img3.src = `/images/TesouraHum.png`

        rodada.textContent = "Novo jogo"
        rodada.style.cssText = "color: white; background: #302d2d; padding: 5px 5px 10px 10px; border-radius: 20px; cursor: pointer";
        rodada.onclick = () => location.reload();

        document.querySelector("#somVitoria").play()


    } else {
        
        img1.src = `/images/TesouraRob.png`
        img2.src = "./images/roboGanhador.png"
        img3.src = `/images/TesouraRob.png`

        rodada.textContent = "Novo jogo"
        rodada.style.cssText = "color: white; background: #302d2d; padding: 5px 5px 10px 10px; border-radius: 20px; cursor: pointer";
        rodada.onclick = () => location.reload();

        document.querySelector("#somDerrota").play()
    }

    return
    
    
}


function atualizarPagina() {
    location.reload();  // ← recarrega a página inteira!
}

function getComputerChoice(){

    let escolhaAleatoria = parseInt(Math.random() * 3);

    const jogadas = ["Papel", "Pedra","Tesoura"]

    escolhaComputador = jogadas[escolhaAleatoria] ;       
  
    return escolhaComputador
}


function decidirGanhador(escolhaComputador,escolhaJogador){
    
    let resultado

    if (escolhaComputador === "Papel" && escolhaJogador === "Tesoura"){
        resultado = "O joador venceu a rodada!";
        
    
    } else if (escolhaComputador === escolhaJogador){
        resultado = "Empate";
        
    
    } else if (escolhaComputador === "Tesoura" && escolhaJogador === "Pedra"){
        resultado = "O joador venceu a rodada!";
        

    } else if (escolhaComputador === "Tesoura" && escolhaJogador === "Papel"){
        resultado = "O computador venceu a rodada!";
        
    
    } else if (escolhaComputador === "Pedra" && escolhaJogador === "Tesoura"){
        resultado = "O computador venceu a rodada!";
        

    } else if (escolhaComputador === "Pedra" && escolhaJogador === "Papel"){
        resultado = "O joador venceu a rodada!";
        

    } else if (escolhaComputador === "Papel" && escolhaJogador === "Pedra"){
        resultado = "O computador venceu a rodada!";
        
    }

    rodada.textContent = `${resultado}`;

    return resultado
}

function playGame() {

    if (pontosJogador + pontosComputador < 5){

        let escolhaComputador = getComputerChoice();
        let resultado = decidirGanhador(escolhaComputador,escolhaJogador);

        // Mudar as imagens

        img1.src = `/images/${escolhaJogador}Hum.png`
        img2.src = "./images/proxRod.png"
        img2.className = "novaRodada"
        img3.src = `/images/${escolhaComputador}Rob.png`


        if (resultado === "O computador venceu a rodada!"){
            pontosComputador++;
            placarRobo.textContent = pontosComputador;
  
        } else if (resultado === "O joador venceu a rodada!"){
            pontosJogador++;
            placarJogador.textContent = pontosJogador;
            
        } else {

        }

        return

    } 

    fimDoJogo()
}





