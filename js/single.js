let getId = location.search;
let id = new URLSearchParams(getId).get("card-id");

let img = document.querySelector(".singe_img");
let title = document.querySelector(".single_title");
let price = document.querySelector("._single_price");
let text = document.querySelector(".single_tarif");
let allComments = document.querySelector(".comment_div");
let inp_comment = document.querySelector(".add_comment");
let btn_comment1 = document.querySelector(".btn_cancel");
let btn_comment2 = document.querySelector(".btn_add-cooment");

fetch(`https://dummyjson.com/products/${id}`)
  .then((res) => res.json())
  .then((data) => {
    getSingleData(data);
  });

function getSingleData(item) {
  let images = Array.isArray(item.images) ? item.images : [];
  img.src = `${images[0] || ""}`;
  img.alt = item.title || "";
  title.innerHTML = `${item.title}`;
  price.innerHTML = `${item.price}`;
  text.innerHTML = `${item.description}`;

  let singleBox = document.querySelector(".single");
  let oldGallery = singleBox.querySelector(".single_gallery");
  if (oldGallery) oldGallery.remove();

  if (images.length > 1) {
    let gallery = document.createElement("div");
    gallery.className = "single_gallery";
    images.forEach((src, index) => {
      let thumb = document.createElement("img");
      thumb.src = src;
      thumb.alt = `${item.title} ${index + 1}`;
      thumb.className = index === 0 ? "gallery_thumb active" : "gallery_thumb";
      thumb.addEventListener("click", () => {
        img.src = src;
        gallery.querySelectorAll(".gallery_thumb").forEach((el) => el.classList.remove("active"));
        thumb.classList.add("active");
      });
      gallery.appendChild(thumb);
    });
    singleBox.appendChild(gallery);
  }
}

function createCommentElement(comment) {
  let newDiv = document.createElement("div");
  let fullName = comment.user?.fullName || comment.user?.username || "Foydalanuvchi";
  let likes = comment.likes ?? 0;

  newDiv.innerHTML = `
    <div class="com">
      <div class="prifile">
        <i class="fa-solid fa-user"></i>
        <h1>${fullName}</h1>
      </div>
      <p>${comment.body}</p>
      <i class="fa-solid fa-thumbs-up"></i>
      <span>${likes}</span>
      <i class="fa-solid fa-thumbs-down"></i>
    </div>
  `;
  return newDiv;
}

// Faqat izohlar massivi kelganda ishlaydi
function getAllComments(comments) {
  allComments.innerHTML = "";
    let natija= comments.slice(0,5)

  natija.map((comment) => {
    allComments.appendChild(createCommentElement(comment));
  });
}

// Faqat bitta yangi izoh qo'shganda ishlaydi
function addSingleComment(comment) {
  allComments.prepend(createCommentElement(comment));
}

fetch("https://dummyjson.com/comments")
  .then((res) => res.json())
  .then((data) => {
    getAllComments(data.comments);
  });

btn_comment1.addEventListener("click", () => {
  inp_comment.value = "";
});

btn_comment2.addEventListener("click", () => {


  fetch("https://dummyjson.com/comments/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      body: inp_comment.value,
      postId: 3,
      userId: 5,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      addSingleComment(data);
      inp_comment.value = "";
    });
});