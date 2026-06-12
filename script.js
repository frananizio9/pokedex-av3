console.log("Script carregado!");

async function buscarPokemon() {

    const nomePokemon = document.getElementById("pokemonInput").value.toLowerCase().trim();
    
    const resultado = document.getElementById("resultado");

    if (nomePokemon === "") {
        resultado.innerHTML =
            "<p>Digite o nome de um Pokémon.</p>";
        return;
    }

    resultado.innerHTML = "<p>Carregando...</p>";

    try {

        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${nomePokemon}`
        );

        if (!response.ok) {
            throw new Error("Pokémon não encontrado.");
        }

        const data = await response.json();

        resultado.innerHTML = `
            <h2>${data.name.toUpperCase()}</h2>

            <img
                src="${data.sprites.front_default}"
                alt="${data.name}"
            >

            <p>
                <strong>Altura:</strong>
                ${data.height}
            </p>

            <p>
                <strong>Peso:</strong>
                ${data.weight}
            </p>

            <p>
                <strong>Tipo:</strong>
                ${data.types
                    .map(tipo => tipo.type.name)
                    .join(", ")}
            </p>
        `;

    } catch (error) {

        resultado.innerHTML = `
            <p style="color:red;">
                Pokémon não encontrado.
            </p>
        `;

        console.error(error);
    }
}