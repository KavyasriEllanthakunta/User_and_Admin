
async function getdata() {
    let res=await fetch("http://localhost:3000/data")
    try {
        if(!res.ok){
            throw new Error("Something happen");
            
        }
        let data=await res.json()
        showData(data)
    } catch (error) {
        console.log(error.message)
    }
}
async function showData(data) {
    let container=document.getElementById("container")
    data.forEach(obj => {
        let item=document.createElement("div")
        item.innerHTML=`
          <img src="${obj.image}">
  <div class="info">
    <p><span>ID:</span> ${obj.id}</p>
    <p><span>Name:</span> ${obj.name}</p>
  </div>
        `
        container.appendChild(item)
    });
    
}
document.addEventListener("DOMContentLoaded", getdata)