async function ej7() {
    const id = document.getElementById("pokemonId").value;

    if (!id) {
        document.getElementById("resultado").innerHTML = "<p>Ingrese un ID válido.</p>";
        return;
    }

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

        if (!res.ok) {
            throw new Error("Pokémon no encontrado");
        }

        const data = await res.json();

        // Obtener habilidades
        const habilidades = data.abilities.map(a => a.ability.name).join(", ");

        document.getElementById("resultado").innerHTML = `
            <div class="card">
                <img src="${data.sprites.front_default}" alt="${data.name}">
                <h2>${data.name} (#${data.id})</h2>
                <p><strong>Peso:</strong> ${data.weight}</p>
                <p><strong>Altura:</strong> ${data.height}</p>
                <p><strong>Habilidades:</strong> ${habilidades}</p>
            </div>
        `;

    } catch (error) {
        document.getElementById("resultado").innerHTML = `<p>Error: ${error.message}</p>`;
    }
}
