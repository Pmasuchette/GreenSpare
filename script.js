// Gráfico (mercado.html)
const ctx = document.getElementById('grafico');

if (ctx) {
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Solar', 'Eólica', 'Hídrica'],
            datasets: [{
                label: 'Crescimento (%)',
                data: [40, 30, 20]
            }]
        }
    });
}

// Simulação de banco de dados (calculo.html)
function buscarDados() {
    const el = document.getElementById("resultado");

    el.innerHTML = "Buscando dados...";

    setTimeout(() => {
        el.innerHTML = `
            <p><strong>Pluviometria:</strong> 1200 mm/ano</p>
            <p><strong>Radiação Solar:</strong> 5.2 kWh/m²/dia</p>
        `;
    }, 700);
}