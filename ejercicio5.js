function ej5() {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
        .then(res => res.json())
        .then(data => {
            console.log("Ejercicio 5");
            data.results.forEach(pokemon => {
                console.log(pokemon.name);
            });
        })
        .catch(err => console.error("Error:", err));
}
