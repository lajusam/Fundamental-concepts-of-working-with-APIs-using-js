

async function fetchData(){
     const breed=  document.getElementById("breed").value.toLowerCase();
    try{
       
        const response= await fetch(`https://dog.ceo/api/breed/${breed}/images/random`)
        if(!response.ok){
            throw new Error("Couldn't fetch the data from the api")
        }
        const data= await response.json();
        // console.log(data);
         const img=document.getElementById("dogimg")
         img.src=data.message;
         img.style.display="block";
    }
    

    catch(error)
    {
        console.log(error);
    }
}