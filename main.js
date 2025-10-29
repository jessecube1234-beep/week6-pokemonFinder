// Base URL
const baseUrl = "https://pokeapi.co/api/v2";

// Selecting the DOM element where the results will show
const content = document.getElementById("content");

// Async funtion to fetch data
async function getPokemonAPI(pokemonName) {
    const name = encodeURIComponent(pokemonName.trim().toLowerCase());
    const endpoint = `${baseUrl}/pokemon/${name}`;

    try {
        const response = await axios.get(endpoint);
        const data = response.data;

        return {
            success: true,
            data: data
        };
    } catch (error) {
        return {
            success: false,
            error: error
        };
    }
}

// Rendering the response from API
function renderAPIResponse(apiResponse) {
    if (apiResponse.success) {
        const {data} = apiResponse;

        content.innerHTML = `
            <div class="card mx-auto mt-4" style="width: 18rem;">
                <img src="${data.sprites.front_default}" class="card-img-top" alt="${data.name}">
                <div class="card-body">
                    <h5 class="card-title text-capitalize">${data.name}</h5>
                    <p class="card-text">
                        <strong>ID:</strong> ${data.id}<br>
                        <strong>Height:</strong> ${data.height / 10} m<br>
                        <strong>Weight:</strong> ${data.weight / 10} kg<br>
                        <strong>Type:</strong> ${data.types.map(t => t.type.name).join(', ')}<br>
                        <strong>Abilities:</strong> ${data.abilities.map(a => a.ability.name).join(', ')}
                    </p>
                </div>
            </div>
        `;
    } else {
        const { error } = apiResponse;

        content.innerHTML = `
            <div class="alert alert-danger mt-4" role="alert">
                The API failed because: ${error.message}
            </div>
        `;
    }
}

// Main function
async function main(pokemonName) {
    const response = await getPokemonAPI(pokemonName);
    renderAPIResponse(response);
}

// Event listener for the search button
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("pokemon-form");
    const searchInput = document.getElementById("pokemon-input");

    form.addEventListener("submit", (e) => {
        //Stopping page reload
        e.preventDefault();
        const name = searchInput.value.trim();
        if (name) {
            main(name);
        } else {
            content.innerHTML = `
                <div class="alert alert-warning mt-4" role="alert">
                    Please enter a Pokemon name or ID.
                </div>
            `;
        }
    });
});