fetchData();

async function fetchData(){
    try{
        const response= await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=44.34&lon=10.99&appid=dc388617954ed091cf09de2599a5d26b&units=metric
`)
        if(!response.ok){
            throw new Error("Couldn't fetch")
        }
        const data= await response.json();
        console.log(data);
    }
    catch(error){
        console.log(error);
    }
}