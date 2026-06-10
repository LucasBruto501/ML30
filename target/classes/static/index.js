document.addEventListener("DOMContentLoaded", carregarChamados);

function carregarChamados() {
    fetch('/api/chamados')
        .then(response => response.json())
        .then(chamados => {
            const grid = document.getElementById('gridChamados');
            grid.innerHTML = '';

            chamados.forEach(chamado => {
                grid.innerHTML += `
                    <div class="chamado-card">
                        <h4>${chamado.titulo}</h4>
                        <p>${chamado.descricao}</p>
                        <strong>Status: ${chamado.status}</strong>
                    </div>
                `;
            });
        });
}document.addEventListener("DOMContentLoaded", carregarChamados);

function carregarChamados() {
    fetch('/api/chamados')
        .then(response => response.json())
        .then(chamados => {
            const grid = document.getElementById('gridChamados');
            grid.innerHTML = '';

            chamados.forEach(chamado => {
                grid.innerHTML += `
                    <div class="chamado-card">
                        <h4>${chamado.titulo}</h4>
                        <p>${chamado.descricao}</p>
                        <strong>Status: ${chamado.status}</strong>
                    </div>
                `;
            });
        });
}

document.getElementById('btnAbrir').addEventListener('click', () => {
    const titulo = document.getElementById('titulo').value;
    const descricao = document.getElementById('descricao').value;

    fetch('/api/chamados', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ titulo, descricao })
    })
    .then(() => {
        document.getElementById('titulo').value = '';
        document.getElementById('descricao').value = '';
        carregarChamados();
    });
});