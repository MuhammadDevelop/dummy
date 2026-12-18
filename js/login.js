let ism = document.querySelector(".login_username")
let parol = document.querySelector(".login_password")
let btn = document.querySelector(".login_btn")
btn.addEventListener("click",()=>{
  let user = {
    username:ism.value,
    password:parol.value
  }
fetch('https://dummyjson.com/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body:JSON.stringify(user)
})
.then(res => res.json())
.then(data=>{
 authdata(data)
});
  
 function authdata(item){
   localStorage.setItem("auth",JSON.stringify(item.accessToken))
  if(item.accessToken){
    showModal("Siz tizimga kirdingiz", {
      type: "success",
      onClose: () => {
        window.location.href = "../html/index.html"
      }
    })
   setTimeout(()=>{
     window.location.href = "../html/index.html"
   },2000)
  }

  
  else if(user.username == "Muhammad" && user.password == "Muhammad02"){
   localStorage.setItem("auth",JSON.stringify(user))

    
    showModal("Siz admin panelga o'tdingiz", {
      type: "success",
      onClose: () => {
        window.location.href = "../html/admin.html"
      }
    })
    setTimeout(()=>{
window.location.href = "../html/admin.html"
    },1500)
  }
  else{
    showModal("qandaydur xatolik bor", { type: "error" })
  }
  
 }
    
})