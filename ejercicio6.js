function ej6() {
    const numero = Math.floor(Math.random() * 898) + 1;

    console.log("Número aleatorio generado:", numero);

    fetch(`https://pokeapi.co/api/v2/pokemon/${numero}`)
        .then(res => res.json())
        .then(data => {
            console.log("Ejercicio 6");
            console.log("Pokémon aleatorio:", data.name);
        })
        .catch(err => console.error("Error:", err));
}
