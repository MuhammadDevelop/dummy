let quti = document.querySelector("#container")
let qidiruv = document.querySelector(".search")
let sorted  = document.querySelector("#selsct")
let logout = document.querySelector(".sign")

let auth = JSON.parse(localStorage.getItem("auth"))
if(auth){
   logout.innerHTML = "chiqish"
      fetch("https://dummyjson.com/products")
.then(res=>res.json())
.then(data=>{
getData(data.products)
})
}
else{
   logout.innerHTML = "kirish"

   showModal("Siz ro'yxatdan o'tishingiz kerak", {
      type: "warning",
      onClose: () => {
         window.location.href = "../html/login.html"
      }
   })
}



function wordcut(text,len){
   if(text.length >50){
      return text = text.slice(0,len) +" ..."
   }
   else{
      return text
   }
}

   function wordcutTitle(item,len){
   
      
   if(item.length > len){
      return item.slice(0,len) 
   }
   else{
      return item
   }
   
}


function getData(item){

quti.innerHTML = ""
   item.map(i=>{
   
    
   let newDiv = document.createElement("div")
   newDiv.className = "div"
   newDiv.innerHTML  = `

<a href="./single.html?card-id=${i.id}" class="div_link">
   <img class="div_img" src="${i.images?.[0] || ""}" alt="${i.title}">
  
<h1 class="div_title">${wordcutTitle(i.title,15)}</h1>
<strong class="div_price">${i.price}</strong>
<p class="div_desc">${wordcut(i.description, 50)}</p>  
</a> 
<button class="div_btn">Ertaga</button>
`

   quti.appendChild(newDiv)

   
    
   })
    
}
qidiruv.addEventListener("keyup",(e)=>{

fetch(`https://dummyjson.com/products/search?q=${e.target.value}`)
.then(res=>res.json())
.then(data=>{
   getData(data.products);
   
})

})
sorted.addEventListener("change",(e)=>{
   console.log(e.target.value);
   
fetch(`https://dummyjson.com/products?sortBy=title&order=${e.target.value}`)
.then(res=>res.json())
.then(data=>{
   getData(data.products);
   
   // getData(data.products);
   
})

   
})
logout.addEventListener("click",()=>{
   localStorage.removeItem("auth")
   showModal("Siz tizimdan chiqdingiz", {
      type: "info",
      onClose: () => {
         window.location.href = "../html/login.html"
      }
   })
})