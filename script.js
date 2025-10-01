let currentsong=new Audio();
let songs=[]
let currfolder
const playMusic = (track,pause=false)=>{
    if(!pause)
    {
        currentsong.play()
        curr.src="pause.svg"    
    }
    
    // let audio=new Audio("/songs/"+track)
    currentsong.src=`/${currfolder}/`+track
    currentsong.play()
    
    document.querySelector(".songinfo").innerHTML=`${track.split("-")[1].replaceAll("%20"," ").replace("mp3"," ")}`
    document.querySelector(".songtime").innerHTML="00/00"
}; 
async function getSongs(folder)
{   songs=[]   
    currfolder=folder
let a= await fetch(`http://127.0.0.1:5500/${folder}/`)
let response=await  a.text();
let div=document.createElement("div")
div.innerHTML= response;
let tds=div.getElementsByTagName("a")
for (let index = 0; index <tds.length; index++) {
    const element = tds[index];
    if(element.href.endsWith("mp3"))
    {  
        
        songs.push(element.href.split(`/${folder}/`)[1])
    }
}
let songUL = document.querySelector(".songlist").getElementsByTagName("ul")[0]
songUL.innerHTML = ""; // Clear previous song list
    for (const song of songs) {
        songUL.innerHTML = songUL.innerHTML + `<li><img class="invert"  src="music.svg" alt="">
            <div class="info">
                  <div class="cont">${song}</div>
                <div> ${song.replaceAll("%20", " ").split("-")[1].replace(".mp3"," ")}</div>
                <div>Artiste</div>
            </div>
            <div class="playnow">
                <span>Play Now</span>
                <img class="invert" src="play.svg" alt="">
            </div></li>`
    }
    
    // Attach an event listener to each song
    Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", () => {
            // console.log(e.querySelector(".info .cont").innerHTML);
            playMusic(e.querySelector(".info .cont").innerHTML);
        });
    });
    
}
async function main()
{
    async function displayAlbums(params) {
     //display all the albums on the page
    let a= await fetch(`http://127.0.0.1:5500/songs/`)
    let response=await  a.text();
    let div=document.createElement("div")
    div.innerHTML= response;
    let anchors=[...div.getElementsByTagName("a")]
    console.log(anchors)
    let array=Array.from(anchors)
     for(let index=0;index<array.length;index++)
       {  const e = array[index];

    let cardContainer=document.querySelector(".card_container")
    if(e.href.includes("/songs/")){
         console.log(e.href)
    let folder=e.href.split("/").slice(-1)[0]
    console.log(folder)
    //Get the metadata of the folder
    let a= await fetch(`http://127.0.0.1:5500/songs/${folder}/info.json`)
    let response=await  a.json();
    console.log(response)
    cardContainer.innerHTML=cardContainer.innerHTML+`<div data-folder="cs1" class="card">
              <div class="play"><img src="plays.svg" alt="" /></div>
              <img
                src="/songs/${folder}/cover.jpeg"
                alt="Happy"
              />
              <h2>${response.title}</h2>
              <p>${response.desc}</p>
            </div>`
    }}
    Array.from(document.getElementsByClassName("card")).forEach(e=>{
        e.addEventListener("click",async item=>{
            // console.log(item,item.currentTarget.dataset)
            songs=await getSongs(`songs/${item.currentTarget.dataset.folder}`)
            
        })
    })
}
    displayAlbums();
await getSongs("songs/ncs") 
playMusic(songs[6],true)  
curr.addEventListener("click",()=>{
  if(currentsong.paused)
  {
     currentsong.play()
     curr.src="pause.svg"
  }
  else{
    currentsong.pause()
    curr.src="player.svg" 
  }
})
function secondsToMinutes(seconds) {
    let min = Math.floor(seconds / 60);  // Convert total seconds to whole minutes
    let sec = Math.floor(seconds % 60);  // Get remaining whole seconds
    return String(min).padStart(2, '0') + ":" + String(sec).padStart(2, '0');
}

//listen for time update
currentsong.addEventListener("timeupdate",()=>{
    document.querySelector(".songtime").innerHTML=`
    ${secondsToMinutes(currentsong.currentTime)}/${secondsToMinutes(currentsong.duration)}`
    document.querySelector(".circle").style.left=(currentsong.currentTime/currentsong.duration)*100+"%"
})
document.querySelector(".seekbar").addEventListener("click", e=>{ 
    let percent= (e.offsetX/e.target.getBoundingClientRect().width)*100
    document.querySelector(".circle").style.left=percent+"%"
    currentsong.currentTime=(percent*currentsong.duration)/100
})
//add an event listener for hamburger
document.querySelector(".hamburger").addEventListener("click",()=>{
    document.querySelector(".left").style.left=0;
})
//event listener for the close functionalitu for the close svg
document.querySelector(".close").getElementsByTagName("img")[0].addEventListener("click",()=>{
    document.querySelector(".left").style.left="-120%";
})
//adding an eventlistner to previous and next
prev.addEventListener("click",()=>{
    let index=songs.indexOf(currentsong.src.split(`/${currfolder}/`)[1])
    let prevind=index-1;
    if(prevind==-1)
    {
        prevind=songs.length-1;
    }
    playMusic(songs[prevind])
})
next.addEventListener("click",()=>{
  let index=songs.indexOf(currentsong.src.split(`/${currfolder}/`)[1])
  let nextind=(index+1)%songs.length
  playMusic(songs[nextind])
})
//add an event to volume 
document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change",(e)=>
{
    currentsong.volume=parseInt(e.target.value)/100
})
}
main()