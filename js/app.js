// Array para armazenar agendamentos localmente
let agendamentos = [];

// Botão para abrir tela de agendamento
document.getElementById('btnAgendar').addEventListener('click', () => {
    document.getElementById('home').style.display = 'none';
    document.getElementById('listaAgendamentos').style.display = 'none';
    document.getElementById('agendamento').style.display = 'block';
    carregarHorarios();
    carregarBarbeiros();
});

// Botão para ver agendamentos
document.getElementById('btnVerAgendamentos').addEventListener('click', () => {
    document.getElementById('home').style.display = 'none';
    document.getElementById('agendamento').style.display = 'none';
    document.getElementById('listaAgendamentos').style.display = 'block';
    renderizarAgendamentos();
});

// Botão para voltar à tela inicial
document.getElementById('btnVoltar').addEventListener('click', () => {
    document.getElementById('listaAgendamentos').style.display = 'none';
    document.getElementById('home').style.display = 'block';
});

// Função para carregar horários
function carregarHorarios() {
    fetch('./data/horarios.json')
        .then(response => {
            if (!response.ok) throw new Error('Erro ao carregar horários');
            return response.json();
        })
        .then(data => {
            const select = document.getElementById('horario');
            select.innerHTML = '<option value="">Selecione um horário</option>';
            data.forEach(h => {
                const option = document.createElement('option');
                option.value = h;
                option.textContent = h;
                select.appendChild(option);
            });
        })
        .catch(error => console.error('Erro:', error));
}

// Função para carregar barbeiros
function carregarBarbeiros() {
    fetch('./data/barbeiros.json')
        .then(response => {
            if (!response.ok) throw new Error('Erro ao carregar barbeiros');
            return response.json();
        })
        .then(data => {
            const select = document.getElementById('barbeiro');
            select.innerHTML = '<option value="">Selecione um barbeiro</option>';
            data.forEach(b => {
                if (b.status === "Disponível") {
                    const option = document.createElement('option');
                    option.value = b.nome;
                    option.textContent = b.nome;
                    select.appendChild(option);
                }
            });
        })
        .catch(error => console.error('Erro:', error));
}

// Validação para não permitir datas passadas
document.getElementById('data').addEventListener('change', (e) => {
    const hoje = new Date().toISOString().split('T')[0];
    if (e.target.value < hoje) {
        alert('Selecione uma data válida!');
        e.target.value = '';
    }
});

// Submit do formulário de agendamento
document.getElementById('formAgendamento').addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const servico = document.getElementById('servico').value;
    const barbeiro = document.getElementById('barbeiro').value;
    const data = document.getElementById('data').value;
    const horario = document.getElementById('horario').value;

    const novoAgendamento = { nome, servico, barbeiro, data, horario };
    agendamentos.push(novoAgendamento);

    enviarAgendamento(novoAgendamento); // Axios para API fake
    alert('Agendamento confirmado!');
    document.getElementById('formAgendamento').reset();
});

// Função para renderizar agendamentos
function renderizarAgendamentos() {
    const lista = document.getElementById('agendamentosList');
    lista.innerHTML = '';
    if (agendamentos.length === 0) {
        lista.innerHTML = '<li class="list-group-item">Nenhum agendamento realizado.</li>';
    } else {
        agendamentos.forEach((a, index) => {
            const item = document.createElement('li');
            item.className = 'list-group-item';
            item.textContent = `${index + 1}. ${a.nome} - ${a.servico} com ${a.barbeiro} em ${a.data} às ${a.horario}`;
            lista.appendChild(item);
        });
    }
}

// Função para enviar agendamento via Axios
function enviarAgendamento(agendamento) {
    axios.post('https://jsonplaceholder.typicode.com/posts', agendamento)
        .then(response => {
            console.log('Agendamento enviado:', response.data);
        })
        .catch(error => {
            console.error('Erro ao enviar agendamento:', error);
        });
}