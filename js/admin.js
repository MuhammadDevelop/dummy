let auth = JSON.parse(localStorage.getItem("auth"))
let alluser = document.querySelector(".container")
let search =document.querySelector(".inp_search")
if(auth){
    fetch("https://dummyjson.com/users")
    .then(res=>res.json())
    .then(data=>{
       getUser(data.users);
        
    })
}
else{
    showModal("Siz Ro'yxatdan o'tishingiz kerak", {
        type: "warning",
        onClose: () => {
            window.location.href = "../html/login.html"
        }
    })
}
search.addEventListener("keyup",(e)=>{
fetch(`https://dummyjson.com/users/search?q=${e.target.value}`)
.then(res => res.json())
.then(data=>{
    getUser(data.users);
    
});
})
function getUser(items){
    alluser.innerHTML = ""
  items.map(i=>{
  
    
    let newUser = document.createElement("div")
    newUser.innerHTML =` <a href="../html/adminSingle.html?user-id=${i.id}">
    <img src="https://randomuser.me/api/portraits/${i.gender === 'female' ? 'women' : 'men'}/${i.id}.jpg" alt="" class="all_img">
    </a> 
        <div class="all_body">
            <h1 class="all_title">
${i.firstName}
            </h1>
            <strong class="all_phone">
           ${i.phone}
            </strong>
     <p class="all_email">
 ${i.email}
     </p>
     <p class="all_gander">
 ${i.gender}
        
     </p>
        </div>`
        alluser.appendChild(newUser)
  })
    
}