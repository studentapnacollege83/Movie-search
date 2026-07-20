let input1=document.querySelector(".input");
let seacrh1=document.querySelector(".search")
let image1=document.querySelector(".image")
let moviename1=document.querySelector(".moviename")
let releaseyear1=document.querySelector(".releaseyear");
let genre1=document.querySelector(".genre")
let rating1=document.querySelector(".imdbrating")
let runtime1=document.querySelector(".runtime")
let language1=document.querySelector(".language")

/* apikey=84138c41 */
const apikey="84138c41";
seacrh1.onclick = () =>{
    if(input1.value===""){
        alert("Enter movie name")
        return
    }
    
 let movie=input1.value;
 let url = `https://www.omdbapi.com/?apikey=${apikey}&t=${movie}`;
 
fetch(url)
.then ((response) =>{
    return response.json();
})
.then((data)=>{
    if(data.Response === "False") {
    alert("Enter correct movie name")
    return
}
    moviename1.textContent=data.Title;
    releaseyear1.textContent=`Released year: ${data.Released}`;
    rating1.textContent=`Rating: ${data.Ratings[0].Value}`;
    runtime1.textContent=`Runtime: ${data.Runtime}`
    language1.textContent=`Language: ${data.Language}`
    genre1.textContent=`Genre: ${data.Genre}`
    image1.src = data.Poster;
    image1.style.display = "block";

})

input1.value="";
}