/* TEMPLATE
  {
    title:"",
    artist:"",
    rating: ,
    releaseDate:,
    genre:"",
    cover:"images/ .png",
    spotify: "",
    favSong1: "",
    favSong2: "",
    badSong: "",
    thoughts: ""
  },
 */
const initialAlbums = [
  {
    title: "Wish You Were Here",
    artist: "Pink Floyd",
    rating: 10.0,
    releaseDate: 1975,
    genre: "Progressive Rock, Art Rock",
    cover: "images/WishYouWereHere.png",
    spotify: "https://open.spotify.com/album/0bCAjiUamIFqKJsekOYuRw",
    favSong1: "Shine on you crazy diamond pt 1-5",
    favSong2: "Wish you were here",
    badSong: "Shine on you crazy diamond pt 6-9",
    thoughts: "My favourite album from Pink Floyd by far. No skips, a very nice tribute to Syd Barret and a perfect way to follow up on one of the biggest selling albums ever. It takes the same amazing sounds and ideas from dark side and uses them in a new way and concept perfectly."
  },
  {
    title: "Abbey Road",
    artist: "The Beatles",
    rating: 8.5,
    releaseDate: 1969,
    genre: "Rock, Pop",
    cover: "images/The_Beatles_Abbey_Road_album_cover.jpg",
    spotify: "https://open.spotify.com/album/0ETFjACtuP2ADo6LFhL6HN",
    favSong1: "Golden Slumbers",
    favSong2: "Come Together",
    badSong: "Mean Mr Mustard",
    thoughts: "Classic album, not my favourite from Beatles but still really good ofc. I don't understand the people who hate on the Beatles. "
  },
  {
    title:"ALBUM",
    artist:"Yuno Miles",
    rating: -10,
    releaseDate: 2025,
    genre:"Comedy Rap, Cloud Rap",
    cover:"images/yuno.png",
    spotify: "https://open.spotify.com/album/7asDWh03u8lvXqWzY6lpBS",
    favSong1: "Bobo's Chicken",
    favSong2: "6'2",
    badSong: "Need That",
    thoughts: "Only album that's ever made me laugh, a very well crafted shitty album that can not be described as anything but a work of art. You can tell the quality by the name of the album alone. 25 minutes I will never get back, impecable."
  },
  {
    title:"MM..FOOD",
    artist:"MF DOOM",
    rating: 9,
    releaseDate: 2004,
    genre:"Underground Hip Hop, Abstract Hip Hop",
    cover:"images/MMfood.jpg",
    spotify: "https://open.spotify.com/album/1UcS2nqUhxrZjrBZ3tHk2N",
    favSong1: "Hoe Cakes",
    favSong2: "Vomitspit",
    badSong: "Fig Leaf Bi-Carbonate",
    thoughts: "Not as good as Madvillany for me but still great, obviously great lyrics and production. Some of the songs I do find samy or annoying but there is some really good stuff here."
  },
    {
    title:"AM",
    artist:"Artic Monkey",
    rating: 5,
    releaseDate: 2013,
    genre: "Alternative Rock, Indie Rock",
    cover:"images/am.jpg",
    spotify: "https://open.spotify.com/album/78bpIziExqiI9qztvNFlQu",
    favSong1: "Arabella",
    favSong2: "No.1 party anthem",
    badSong: "I wanna be yours",
    thoughts: "Overratted AF just straight mid"
  },
    {
    title:"Dark Side Of The Moon",
    artist:"Pink Floyd",
    rating: 9.5,
    releaseDate: 1973,
    genre:"Progessive Rock, Art Rock",
    cover:"images/DarkSide.jpg",
    spotify: "https://open.spotify.com/album/4LH4d3cOWNNsVw41Gqt2kv",
    favSong1: "Time",
    favSong2: "Brain Damage",
    badSong: "On the Run",
    thoughts: "Still a brilliant album but definetley a tad overrated, I don't think its even Pink Floyds best. My favourite thing about the album is how is sounds like 1 big song. It also has my favourite pink floyd song, Time so I cant't give it anyless then 9.5"
  },
   {
    title:"The Wall",
    artist:"Pink Floyd",
    rating: 8.0,
    releaseDate: 1979,
    genre:"rock opera, progressive rock",
    cover:"images/theWall.jpg",
    spotify: "https://open.spotify.com/artist/0k17h0D3J5VfsdmQ1iZtE9/discography/album",
    favSong1: "Comfortably Numb",
    favSong2: "Young Lust",
    badSong: "Goodbye Cruel World",
    thoughts: "Just feels quite bloated off nothing songs, I dont't get why this is people's fav pink floyd album. Still high quality with some great songs but doesn't stand up to some off the other floyd albums"
  },
    {
    title:"Quebec",
    artist:"Ween",
    rating: 9.5,
    releaseDate: 2003,
    genre:"Alt Rock, Folk Rock",
    cover:"images/quebec.jpg",
    spotify: "https://open.spotify.com/album/0GOWw5YVpOmIX6mUtjLi30",
    favSong1: "If You Could Save Yourself",
    favSong2: "Transdermal Celebration",
    badSong: "The Fucked jam",
    thoughts: "Great album with some of my fav songs on it. The album get less energetic and more somber as it progresses which is cool. Some of the songs are pretty bad which keeps it from being a 10. Not as much humour in this album compared to say Mollusk but trades it for some really good songs"
  },  {
    title:"The Piper at the Gates of Dawn",
    artist:"Pink Floyd",
    rating: 7.5,
    releaseDate: 1967,
    genre:"Psychedelic rock, Blues",
    cover:"images/piper.jpg",
    spotify: "https://open.spotify.com/album/2Se4ZylF9NkFGD92yv1aZC",
    favSong1: "Astronomy Dommie",
    favSong2: "Matilda Mother",
    badSong: "Pow R. Toc H.",
    thoughts: "Very good for a first album, would be a 10 if listened to on Lsd"
  },
   {
    title:"Madvilliany",
    artist:"MF DOOM",
    rating: 9.5,
    releaseDate: 2004,
    genre:"Abstract Hip Hop, Experimental Hip Hop",
    cover:"images/caps.jpg",
    spotify: "https://open.spotify.com/album/19bQiwEKhXUBJWY6oV3KZk",
    favSong1: "ALL CAPS",
    favSong2: "Fancy Clown",
    badSong: "Strange Ways",
    thoughts: "MF DOOMS best work, so of the best lyrics of the genre, peak."
  },

];
// ----------------------------------------------------------------------------------------------//

function albumRank () {
        const sortedAlbums = [...initialAlbums].sort((a, b) => b.rating - a.rating);
        sortedAlbums.forEach((album, i) => {
            album.rank = i + 1
        });
        return sortedAlbums;
}


function albumContent(albums) {
    const content = document.getElementById("page");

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
            <p class="ReleaseDate">${album.releaseDate}</p>
            <p class="Genre">${album.genre}</p>
            <a href="${album.spotify}" target="_blank">
                <img class="spotify" src="spotify.png" alt="spotify link">
            </a>
        </div>
        `;

        content.appendChild(albumDiv);
    });
}

function MoreInfoContent(AlbumClicked) {
    const content = document.getElementById("MoreInfoPage");
    content.innerHTML = "";

    const albumDiv = document.createElement("div");
    albumDiv.className = "AlbumContent";

    albumDiv.innerHTML = `
    <img  id="CssCover" src="${AlbumClicked.cover}" alt="${AlbumClicked.title}">
        <div id="MoreInfo">
            <div class="TitleBar">
                <h1>${AlbumClicked.title}</h1>
                <p id="Rating">${AlbumClicked.rating}</p>
            </div>
            <h2>Favourite Songs 🤩</h2>
            <ul id="favSongs">
                <li>${AlbumClicked.favSong1}</li>
                <li>${AlbumClicked.favSong2}</li>
            </ul>
            <h2>Least Favourite Song 🤢</h2>
            <ul id="worstSong">
                <li>${AlbumClicked.badSong}</li>
            </ul>
            <p class="TitleBar"></p>
            <p id="thoughts">${AlbumClicked.thoughts}</p>
        </div>
    `;
    content.appendChild(albumDiv);
}



// main program
const albums = albumRank();

const pageContainer = document.getElementById("page");
if (pageContainer) {
  albumContent(albums);

  // Add click events to album images
  const images = document.querySelectorAll("#page .AlbumInfo img.Cover");
  images.forEach((img, index) => {
    img.addEventListener("click", () => {
      localStorage.setItem("album", JSON.stringify(albums[index]));
      window.location.href = "HTMLMoreInfo.html";
    });
  });
}

const moreInfoContainer = document.getElementById("MoreInfoPage");
const savedAlbum = JSON.parse(localStorage.getItem("album"));
if (moreInfoContainer && savedAlbum) {
  MoreInfoContent(savedAlbum);
}





