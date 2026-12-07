/* ============================================================
   CRONÔMETRO ON-LINE - LÓGICA
   Mapa rápido:
   1 Estado | 2 Elementos da página | 3 Mostrar o tempo
   4 Ler as caixinhas | 5 Iniciar/pausar/reiniciar
   6 Alarme e som | 7 Cliques | 8 Começo
   ============================================================ */

/* 1. ESTADO: a "memória" do relógio */
let modo = 'crono';          // 'crono' ou 'temporizador'
let rodando = false;
let pausado = false;
let terminou = false;        // temporizador acabou, alarme tocando
let somLigado = true;        // NOVO: som do alarme ligado/desligado
let intervalo = null;
let inicioEm = 0;
let acumuladoMs = 0;         // crono: tempo passado | temporizador: tempo que falta
let ultimoSegundoExibido = -1;

/* 2. ELEMENTOS DA PÁGINA: pega cada peça pelo id/classe do HTML */
const tempoEl = document.querySelector('#tempo');
const caixa = document.querySelector('#caixa');
const titulo = document.querySelector('.titulo');
const btnPlay = document.querySelector('#btn-play');
const btnReset = document.querySelector('#btn-reset');
const btnTimer = document.querySelector('#btn-temporizador');
const btnCrono = document.querySelector('#btn-cronometro');
const configTemp = document.querySelector('#config-temporizador');
const minInput = document.querySelector('#input-min');
const segInput = document.querySelector('#input-seg');
const btnPararAlarme = document.querySelector('#btn-parar-alarme');
const mensagemFim = document.querySelector('#mensagem-fim');
const btnSom = document.querySelector('#btn-som'); // NOVO: botão do som

/* 3. MOSTRAR O TEMPO: transforma milissegundos em 00:00:00 no visor */
function formatar(totalSegundos) {
    const h = Math.floor(totalSegundos / 3600);
    const m = Math.floor((totalSegundos % 3600) / 60);
    const s = totalSegundos % 60;
    return String(h).padStart(2, '0') + ':' +
           String(m).padStart(2, '0') + ':' +
           String(s).padStart(2, '0');
}

function tempoAtualMs() {
    if (!rodando) return acumuladoMs;
    const delta = performance.now() - inicioEm;
    return modo === 'crono' ? acumuladoMs + delta : acumuladoMs - delta;
}

function segundosParaExibir() {
    // Temporizador parado: visor mostra a prévia das caixinhas
    if (modo === 'temporizador' && !rodando && !pausado && !terminou && acumuladoMs === 0) {
        return totalConfiguradoSegundos();
    }
    const ms = tempoAtualMs();
    return modo === 'crono'
        ? Math.floor(ms / 1000)
        : Math.max(0, Math.ceil(ms / 1000));
}

function atualizar() {
    if (modo === 'temporizador' && rodando && tempoAtualMs() <= 0) {
        finalizarTemporizador();
        return;
    }
    const seg = segundosParaExibir();
    if (seg !== ultimoSegundoExibido) {
        ultimoSegundoExibido = seg;
        tempoEl.textContent = formatar(seg);
    }
}

/* 4. LER AS CAIXINHAS: soma minutos + segundos e arruma (90 seg = 1:30) */
function totalConfiguradoSegundos() {
    const m = Math.max(0, parseInt(minInput.value) || 0);
    const s = Math.max(0, parseInt(segInput.value) || 0);
    return m * 60 + s;
}

function lerTempoConfigurado() {
    const total = totalConfiguradoSegundos();
    minInput.value = Math.floor(total / 60);
    segInput.value = total % 60;
    return total * 1000;
}

/* 5. CONTROLE: iniciar, pausar, reiniciar, terminar e trocar de modo */
function iniciar() {
    prepararAudio();
    pararAlarme();

    if (modo === 'temporizador' && acumuladoMs <= 0) {
        acumuladoMs = lerTempoConfigurado();
        if (acumuladoMs <= 0) {
            alert('Coloca um tempo primeiro!');
            return;
        }
    }

    inicioEm = performance.now();
    rodando = true;
    pausado = false;
    terminou = false;
    caixa.classList.add('rodando');
    caixa.classList.remove('pausado');
    btnPlay.textContent = '⏸ Pausar';
    btnReset.classList.remove('escondido');
    ultimoSegundoExibido = -1;
    atualizar();
    intervalo = setInterval(atualizar, 100);
}

function pausar() {
    acumuladoMs = tempoAtualMs();
    rodando = false;
    pausado = true;
    clearInterval(intervalo);
    caixa.classList.remove('rodando');
    caixa.classList.add('pausado');
    btnPlay.textContent = '▶ Continuar';
}

function reiniciar() {
    clearInterval(intervalo);
    pararAlarme();
    rodando = false;
    pausado = false;
    terminou = false;
    acumuladoMs = 0;
    caixa.classList.remove('rodando', 'pausado');
    btnPlay.textContent = '▶ Iniciar';
    btnReset.classList.add('escondido');
    ultimoSegundoExibido = -1;
    atualizar();
}

function finalizarTemporizador() {
    clearInterval(intervalo);
    rodando = false;
    pausado = false;
    terminou = true;
    acumuladoMs = 0;
    caixa.classList.remove('rodando');
    btnPlay.textContent = '▶ Iniciar';
    ultimoSegundoExibido = -1;
    atualizar();
    tocarAlarme();
}

function trocarModo(novoModo) {
    modo = novoModo;
    btnTimer.classList.toggle('cronometro-ativo', modo === 'temporizador');
    btnCrono.classList.toggle('cronometro-ativo', modo === 'crono');
    configTemp.classList.toggle('escondido', modo !== 'temporizador');
    titulo.innerHTML = modo === 'temporizador'
        ? 'Temporizador <span>On-line</span>'
        : 'Cronômetro <span>On-line</span>';
    reiniciar();
}

/* 6. ALARME E SOM: bip, vibração e o botão 🔊/🔇 */
let audioCtx = null;
let intervaloAlarme = null;

function prepararAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function tocarBip() {
    if (!somLigado) return; // som desligado: não bipa
    prepararAudio();
    const osc = audioCtx.createOscillator();
    const ganho = audioCtx.createGain();
    osc.type = 'square';
    osc.frequency.value = 880;
    ganho.gain.value = 0.15;
    osc.connect(ganho);
    ganho.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.25);
}

function tocarAlarme() {
    btnPararAlarme.classList.remove('escondido');
    mensagemFim.classList.remove('escondido');
    tocarBip();
    intervaloAlarme = setInterval(tocarBip, 500);
    if (navigator.vibrate) {
        navigator.vibrate([300, 100, 300, 100, 300]);
    }
}

function pararAlarme() {
    clearInterval(intervaloAlarme);
    intervaloAlarme = null;
    btnPararAlarme.classList.add('escondido');
    mensagemFim.classList.add('escondido');
    if (navigator.vibrate) {
        navigator.vibrate(0);
    }
}

// NOVO: clique no botão do som liga/desliga o bip e troca o ícone
function alternarSom() {
    somLigado = !somLigado;
    btnSom.textContent = somLigado ? '🔊' : '🔇';
    btnSom.classList.toggle('som-desligado', !somLigado);
    btnSom.setAttribute('aria-label', somLigado ? 'Desligar som do alarme' : 'Ligar som do alarme');
    btnSom.title = somLigado ? 'Desligar som do alarme' : 'Ligar som do alarme';
    if (somLigado && terminou) tocarBip(); // religou durante o alarme: bipa já
}

/* 7. CLIQUES: liga cada botão à sua função */
btnPlay.addEventListener('click', () => {
    rodando ? pausar() : iniciar();
});

btnReset.addEventListener('click', reiniciar);
btnTimer.addEventListener('click', () => trocarModo('temporizador'));
btnCrono.addEventListener('click', () => trocarModo('crono'));
btnPararAlarme.addEventListener('click', pararAlarme);
btnSom.addEventListener('click', alternarSom); // NOVO

// Editou as caixinhas parado: arruma os números e atualiza a prévia
[minInput, segInput].forEach(input => {
    input.addEventListener('change', () => {
        if (modo === 'temporizador' && !rodando && !pausado) {
            terminou = false;
            lerTempoConfigurado();
            ultimoSegundoExibido = -1;
            atualizar();
        }
    });
});

/* 8. COMEÇO: mostra o tempo inicial ao abrir a página */
atualizar();