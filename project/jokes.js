

async function fetchData(){
    try{
        const jokeid=document.getElementById("jokeid").value.trim();
       const response = await fetch(`https://icanhazdadjoke.com/j/${jokeid}
`, {
        headers: { "Accept": "application/json" }
    });      
        if(!response.ok){
            throw new Error("Couldn't fetch")
        }

         const data = await response.json();
         document.getElementById("jokeDisplay").innerText=data.joke;
        console.log(data);
    }
    catch(error){
        console.log(error);
         document.getElementById("jokeDisplay").innerText = error.message;
    }
}
// joke id
// 0189hNRf2g

// 08EQZ8EQukb

// 08xHQCdx5Ed

// 1DQZDY0gVnb

// 0DQKB51oGlb