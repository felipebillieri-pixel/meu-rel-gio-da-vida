// Substitua esta data pela sua data de nascimento (ANO, MÊS - 1, DIA)
// Mês é 0-indexed: Janeiro = 0, Fevereiro = 1, Março = 2, etc.
const dataNascimento = new Date(2010, 2, 5); // Data: 05/03/2010

function atualizarRelogio() {
    const agora = new Date();
    const diferenca = agora - dataNascimento; // Diferença em milissegundos

    // Converte a diferença de tempo para as unidades
    const segundosTotais = Math.floor(diferenca / 1000);
    const minutosTotais = Math.floor(segundosTotais / 60);
    const horasTotais = Math.floor(minutosTotais / 60);
    const diasTotais = Math.floor(horasTotais / 24);

    // Calcula as unidades exatas de tempo
    const anos = Math.floor(diasTotais / 365.25);
    const meses = Math.floor((diasTotais % 365.25) / 30.44); // Média de dias por mês
    const dias = Math.floor((diferenca / (1000 * 60 * 60 * 24)) % 30.44);
    const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

    // Atualiza os elementos no HTML
    document.getElementById('anos').innerText = anos;
    document.getElementById('meses').innerText = meses;
    document.getElementById('dias').innerText = dias;
    document.getElementById('horas').innerText = horas;
    document.getElementById('minutos').innerText = minutos;
    document.getElementById('segundos').innerText = segundos;
}

// Atualiza o relógio a cada segundo
setInterval(atualizarRelogio, 1000);

// Chama a função uma vez para carregar o relógio imediatamente
atualizarRelogio();