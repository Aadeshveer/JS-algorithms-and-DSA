let searchArr = []
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-button");
const pokemonName = document.getElementById("pokemon-name");
const pokemonId = document.getElementById("pokemon-id");
const weight = document.getElementById("weight");
const height = document.getElementById("height");
const types = document.getElementById("types");
const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const specialAttack = document.getElementById("special-attack");
const specialDefence = document.getElementById("special-defense");
const speed = document.getElementById("speed");
const image1 = document.getElementById("sprite")
const image2 = document.getElementById("spriteBack")
searchBtn.addEventListener("click",searchPoke)

function searchPoke(){
    const inp = searchInput.value.toLowerCase();
    fetch(`https://pokeapi.co/api/v2/pokemon/${inp}`)
    .then((response)=>{
        if(!response.ok){
            throw new Error("Pokémon not found");
        }
        else{
            return response.json();
        }
    })
    .then((pokeData)=>{
        pokemonName.innerText = pokeData.name.toUpperCase();
        pokemonId.innerText = pokeData.id;
        weight.innerText = pokeData.weight;
        height.innerText = pokeData.height;
        types.innerHTML = TypesElem(pokeData.types);
        hp.innerText = pokeData.stats[0].base_stat;
        attack.innerText = pokeData.stats[1].base_stat;
        defense.innerText = pokeData.stats[2].base_stat;
        specialAttack.innerText = pokeData.stats[3].base_stat;
        specialDefence.innerText = pokeData.stats[4].base_stat;
        speed.innerText = pokeData.stats[5].base_stat;
        image1.src = pokeData.sprites.front_default;
        image1.style.opacity = "100";
        image2.src = pokeData.sprites.back_default;
        image2.style.opacity = "100";

    })
    .catch(error => {
        alert(error.message);
    });
}

function TypesElem(types){
    let Elem = "";
    types.forEach(typeInfo => {
        Elem+="<span>"+typeInfo.type.name.toUpperCase()+" </span>";
    });
    return Elem;
}