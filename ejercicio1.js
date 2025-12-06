function ej1() {
    const id = prompt("Ingrese un ID de Pokémon:");

    if (!id) {
        console.log("No se ingresó un ID.");
        return;
    }

    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        .then(res => {
            if (!res.ok) {
                throw new Error("Pokémon no encontrado");
            }
            return res.json();
        })
        .then(data => {
            console.log("Nombre del Pokémon:", data.name);
        })
        .catch(error => {
            console.error("Error:", error.message);
        });
}
