// Executa assim que a página carrega
document.addEventListener("DOMContentLoaded", carregarAgendamentos);

function adicionarAgendamento() {
    const cliente = document.getElementById('nomeCliente').value;
    const data = document.getElementById('data').value;
    const hora = document.getElementById('horas').value;
    const servico = document.getElementById('procedimentos').value;
    const valor = parseFloat(document.getElementById('valor').value);

    // Validação para não salvar campos vazios
    if (!cliente || !data || !hora || !servico || isNaN(valor)) {
        alert("Por favor, preencha todas as informações da cliente!");
        return;
    }

    const agendamento = { cliente, data, hora, servico, valor, id: Date.now() };

    // Busca a lista atual ou cria uma nova se estiver vazia
    let lista = JSON.parse(localStorage.getItem('agendaTaynaLash')) || [];
    lista.push(agendamento);
    
    // Salva no banco de dados local do navegador
    localStorage.setItem('agendaTaynaLash', JSON.stringify(lista));

    carregarAgendamentos();
    limparCampos();
    
}

function carregarAgendamentos() {
    const listaHtml = document.getElementById('listaAgendamentos');
    listaHtml.innerHTML = "";
    
    let lista = JSON.parse(localStorage.getItem('agendaTaynaLash')) || [];

    // Organiza por data e por hora automaticamente
    lista.sort((a, b) => a.data.localeCompare(b.data) || a.hora.localeCompare(b.hora));

    let faturamentoTotal = 0;

    lista.forEach(item => {
        faturamentoTotal += item.valor;
        const dataFormatada = item.data.split('-').reverse().join('/');
        
        const li = document.createElement(`li`);
        li.innerHTML = `
            <div>
                <strong>${item.hora} - ${item.cliente}</strong><br>
                <small>🌸 ${item.servico} | R$ ${item.valor.toFixed(2)}</small><br>
                <small style="color: #9575cd;">📅 ${dataFormatada}</small>
            </div>
            <button class="btn-deletar" onclick="excluirAgendamento(${item.id})">Excluir</button>
        `;
        listaHtml.appendChild(li);
    });

    // Atualiza o painel de faturamento se ele existir na tela
    const painelFaturamento = document.getElementById('totalFaturado');
    if (painelFaturamento) {
        painelFaturamento.innerHTML = `R$ ${faturamentoTotal.toFixed(2).replace('.', ',')}`;
    }
}



function excluirAgendamento(id) {
    let lista = JSON.parse(localStorage.getItem('agendaTaynaLash')) || [];
    lista = lista.filter(item => item.id !== id);
    localStorage.setItem('agendaTaynaLash', JSON.stringify(lista));
    carregarAgendamentos();
}

function limparCampos() {
    document.getElementById('nomeCliente').value = '';
    document.getElementById('data').value = '';
    document.getElementById('hora').value = '';
    document.getElementById('procedimentos').value = '';
    document.getElementById('valor').value = '';
}
