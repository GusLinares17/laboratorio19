let lista12 = [];
let inicio12 = 0;
const tam12 = 3;

async function ej12() {
    document.getElementById("resultado").innerHTML = "<p>Cargando Pokémon...</p>";

    lista12 = [];
    inicio12 = 0;

    // Mostrar botones
    document.getElementById("btnAnterior").style.display = "inline-block";
    document.getElementById("btnSiguiente").style.display = "inline-block";

    // Cargar Pokémon 1 al 12
    for (let i = 1; i <= 12; i++) {
        try {
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
            const data = await res.json();
            lista12.push(data);
        } catch (error) {
            console.error("Error cargando Pokémon ID " + i, error);
        }
    }

    mostrar12();
}

function mostrar12() {
    const cont = document.getElementById("resultado");

    const grupo = lista12.slice(inicio12, inicio12 + tam12);

    cont.innerHTML = `
        <div class="cards-container">
            ${grupo.map(p => `
                <div class="card">
                    <img src="${p.sprites.front_default}">
                    <h3>${p.name}</h3>
                    <p>ID: ${p.id}</p>
                </div>
            `).join("")}
        </div>
    `;

    actualizarBotones12();
}

function siguiente12() {
    if (inicio12 + tam12 < lista12.length) {
        inicio12 += tam12;
        mostrar12();
    }
}

function anterior12() {
    if (inicio12 - tam12 >= 0) {
        inicio12 -= tam12;
        mostrar12();
    }
}

function actualizarBotones12() {
    document.getElementById("btnAnterior").disabled = (inicio12 === 0);
    document.getElementById("btnSiguiente").disabled =
        (inicio12 + tam12 >= lista12.length);
}
