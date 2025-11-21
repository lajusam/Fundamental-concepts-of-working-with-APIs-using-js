// // fetch() is a built-in JavaScript function used to make API calls.
// It returns a Promise, so you use .then() or async/await.

// fetch("https://pokeapi.co/api/v2/pokemon/spongebob")
// .then(response=> {
//     if(!response.ok){
//         throw new Error("Could not fetch resource")
//     }
//     return response.json();
// })
// .then(data=>console.log(data.id))
// .catch(error=> console.error(error));




// This code uses fetch() to get information about a Pokémon from the PokéAPI based on the name the user types into an input field. When fetchData() runs, it reads the value from the HTML input with the ID pokemonName, converts it to lowercase, and sends a request to https://pokeapi.co/api/v2/pokemon/<name>. Because fetch() returns a Promise, the code uses await to wait for the response. If the response is not successful (response.ok is false), it throws an error. If the request is successful, it converts the response to JSON and extracts the Pokémon’s front sprite image. Then it updates the src of the image element with ID pokemonsprite so the Pokémon picture appears on the screen. If anything goes wrong (wrong name, network issue, etc.), the error is caught and printed in the console.

fetchData();

async function fetchData(){

    try{
        const pokemonName=document.getElementById("pokemonName").value.toLowerCase();


        const response =await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
        if(!response.ok){
            throw new Error("could not fetch resourse")
        }
        
        const data = await response.json();
        //   console.log(data)  
        const pokemonSprite=data.sprites.front_default;
        const imgelement = document.getElementById("pokemonsprite");

        imgelement.src=pokemonSprite;
        imgelement.style.display="block";



    }
    catch(error){
        console.error(error);
    }
}