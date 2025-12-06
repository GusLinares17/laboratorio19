async function ej9() {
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

        // Obtener los tipos
        const tipos = data.types.map(t => t.type.name).join(", ");

        document.getElementById("resultado").innerHTML = `
            <div class="card">
                <img src="${data.sprites.front_default}" alt="${data.name}">
                <h2>${data.name} (#${data.id})</h2>
                <p><strong>Tipos:</strong> ${tipos}</p>
            </div>
        `;

    } catch (error) {
        document.getElementById("resultado").innerHTML = `<p>Error: ${error.message}</p>`;
    }
}
