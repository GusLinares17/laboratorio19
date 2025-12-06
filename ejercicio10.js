async function ej10() {
    const id = document.getElementById("pokemonId").value;

    if (!id) {
        document.getElementById("resultado").innerHTML = "<p>Ingrese un nombre o ID válido.</p>";
        return;
    }

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id.toLowerCase()}`);

        if (!res.ok) {
            throw new Error("Pokémon no encontrado");
        }

        const data = await res.json();

        // Convertimos todos los stats en filas HTML
        const filas = data.stats
            .map(s => `
                <tr>
                    <td>${s.stat.name}</td>
                    <td>${s.base_stat}</td>
                </tr>
            `)
            .join("");

        // Mostrar tarjeta
        document.getElementById("resultado").innerHTML = `
            <div class="card">
                <img src="${data.sprites.front_default}" alt="${data.name}">
                <h2>${data.name} (#${data.id})</h2>

                <h3>Estadísticas base:</h3>
                <table border="1" cellpadding="5">
                    <tr><th>Stat</th><th>Valor</th></tr>
                    ${filas}
                </table>
            </div>
        `;

    } catch (error) {
        document.getElementById("resultado").innerHTML = `<p>Error: ${error.message}</p>`;
    }
}
