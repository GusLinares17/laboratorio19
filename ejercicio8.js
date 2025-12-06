async function ej8() {
    const contenedor = document.getElementById("resultado");
    contenedor.innerHTML = "<p>Cargando Pokémon...</p>";

    const pokemons = [];

    // Obtener Pokémon del 1 al 10
    for (let i = 1; i <= 10; i++) {
        try {
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
            const data = await res.json();
            pokemons.push(data);
        } catch (error) {
            console.error("Error al obtener Pokémon:", i, error);
        }
    }

    // Renderizar tarjetas
    contenedor.innerHTML = `
        <div class="cards-container">
            ${pokemons.map(p => `
                <div class="card">
                    <img src="${p.sprites.front_default}" alt="${p.name}">
                    <h3>${p.name}</h3>
                    <p>ID: ${p.id}</p>
                </div>
            `).join("")}
        </div>
    `;
}
