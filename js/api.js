function enviarAgendamento(agendamento) {
    axios.post('https://jsonplaceholder.typicode.com/posts', agendamento)
        .then(response => {
            alert(`Agendamento confirmado!\nID: ${response.data.id}`);
        })
        .catch(error => {
            alert('Erro ao confirmar agendamento.');
            console.error(error);
        });
}