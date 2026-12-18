let url = location.search
let id  = new URLSearchParams(url).get("user-id")
let rasmi = document.querySelector(".all_img")
let ismi = document.querySelector(".all_title")
let telefon = document.querySelector(".all_phone")
let email = document.querySelector(".all_email")
let jinsi = document.querySelector(".all_gander")
let locationn = document.querySelector(".loacion__src")
let delet = document.querySelector(".delete-btn")
fetch(`https://dummyjson.com/users/${id}`)
.then(res => res.json())
.then(data=>getOneUser(data))
function getOneUser(person){
    let lang =person.address.coordinates.lng
    let lat =person.address.coordinates.lat


    

rasmi.src = `https://randomuser.me/api/portraits/${person.gender === 'female' ? 'women' : 'men'}/${person.id}.jpg`
ismi.innerHTML =  `${person.firstName}`
telefon.innerHTML =  `${person.phone}`
email.innerHTML =  `${person.email}`
jinsi.innerHTML =  `${person.gender}`
 locationn.src = `https://maps.google.com/maps?q=${lat},${lang}&z=15&output=embed`


}
delet.addEventListener("click",()=>{
fetch(`https://dummyjson.com/users/${id}`, {
  method: 'DELETE',
})
.then(res => res.json())
.then(data=>{
    console.log(data);
    
if(data){
   showModal("Bu inson o'chirildi", {
     type: "success",
     onClose: () => {
       window.location.href = "../html/admin.html"
     }
   })
   setTimeout(()=>{
 window.location.href = "../html/admin.html"
   },2000)
    
}
else{
    showModal("Tizimda qandaydur xatolik bor ", { type: "error" })
}
    
})  
})