// upload image swap
const imageUpload = document.getElementById("imageUpload");
const previewImage = document.getElementById("previewImage");
const label = document.querySelector(".upload-box label");

imageUpload.addEventListener("change", function() {
    const file = this.files[0];

    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImage.src = e.target.result;
            previewImage.style.display = "block";
            label.style.display = "none";
        }
        reader.readAsDataURL(file);
    }
});

//-------------------------------------------------------//
//upload input data
const initialAlbums = [];

function albumRank () {
    const sortedAlbums = [...initialAlbums].sort((a, b) => b.rating - a.rating);
    sortedAlbums.forEach((album, i) => {
        album.rank = i + 1;
    });

    return sortedAlbums;
}


function albumContent(albums) {
    const content = document.getElementById("personalRankPage");
    albums.forEach(album => {

        const albumDiv = document.createElement("div");
        albumDiv.className = "AlbumInfo";

        albumDiv.innerHTML = `
        <p class="rank">${album.rank}</p>
        <img class="Cover expand" src="${album.cover}" alt="${album.title}">
        <div class="InfoContent">
            <h2 class="expand">${album.title}</h2>
            <p class="Rating">${Number(album.rating).toFixed(1)}</p>
            <p class="Artist">${album.artist}</p>
        </div>
        <button class="deleteBtn" data-id="${album.id}">Delete</button>
        `;
        content.appendChild(albumDiv);
    });
}


function validateForm() {
  let checkEmpty1 = document.forms["myForm"]["albumName"].value;
  let checkEmpty2 = document.forms["myForm"]["artistName"].value;
  let checkEmpty3 = document.forms["myForm"]["rating"].value;

  if (checkEmpty1 == "" || checkEmpty2 == "" || checkEmpty3 == "") {
    alert("Information not filled out");
    return false;
  }

  return true;
}

function saveAlbums() {
    localStorage.setItem("albums", JSON.stringify(initialAlbums));
}

function infoGather() {
    const albumName = document.getElementById("albumName").value;
    const artistName = document.getElementById("artistName").value;
    const rating = document.getElementById("rating").value;

    const album = {
        id: Date.now(),
        title: albumName,
        artist: artistName,
        rating: Number(rating),
        cover: previewImage.src
    };
    initialAlbums.push(album);
}

function deleteAlbum(id) {
    const index = initialAlbums.findIndex(album => album.id == id);
    if (index !== -1) {
        initialAlbums.splice(index, 1);
    }
    saveAlbums();

    const albums = albumRank();
    document.querySelectorAll(".AlbumInfo").forEach(el => el.remove());
    albumContent(albums);
}




const form = document.getElementById("inputForm");
form.addEventListener("submit", (event) => {
    event.preventDefault();

    if(!validateForm()) return;
    infoGather();
    saveAlbums();

    const albums = albumRank();
    document.querySelectorAll(".AlbumInfo").forEach(el => el.remove());
    albumContent(albums);

    form.reset();
    imageUpload.value = "";
    previewImage.src = "";
    previewImage.style.display = "none";
    label.style.display = "block";
    ratingDisplay.textContent = Number(ratingSlider.value).toFixed(1);
});


document.addEventListener("click", function(e){
    if(e.target.classList.contains("deleteBtn")){
        const id = e.target.dataset.id;
        deleteAlbum(id);

    }

});

const ratingSlider = document.getElementById("rating");
const ratingDisplay = document.getElementById("ratingValue");

ratingSlider.addEventListener("input", function() {
    ratingDisplay.textContent = Number(this.value).toFixed(1);
});

//Load Stored Album List
const savedAlbums = JSON.parse(localStorage.getItem("albums"));
if (savedAlbums && Array.isArray(savedAlbums)) {
    initialAlbums.push(...savedAlbums);

    const albums = albumRank();
    albumContent(albums);
}