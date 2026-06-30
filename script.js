const playlist = [
  { name: "Aaruyire.mp3", tag: "Tamil" },
  { name: "Adiyae-Kolluthey.mp3", tag: "Tamil" },
  { name: "Agasatha.mp3", tag: "Tamil" },
  { name: "Ambikapathy.mp3", tag: "Tamil" },
  { name: "Baila Conmigo.mp3", tag: "English" },
  { name: "Bhool bhulaya.mp3", tag: "Hindi" },
  { name: "dil ka kya.mp3", tag: "Hindi" },
  { name: "Drivers License.mp3", tag: "English" },
  { name: "Harley-In-Hawai.mp3", tag: "English" },
  { name: "hawaa banke.mp3", tag: "Hindi" },
  { name: "hey mama.mp3", tag: "English" },
  { name: "Idhazhin Oram.mp3", tag: "Tamil" },
  { name: "Kaarkuzhal-Kadavaiye.mp3", tag: "Tamil" },
  { name: "Kadhal-Sadugudu.mp3", tag: "Tamil" },
  { name: "Kannadi Poove.mp3", tag: "Tamil" },
  { name: "Mast Magan.mp3", tag: "Hindi" },
  { name: "Muththa-Mazhai.mp3", tag: "Tamil" },
  { name: "Naan-Nee.mp3", tag: "Tamil" },
  { name: "Naan-Un.mp3", tag: "Tamil" },
  { name: "on my mind.mp3", tag: "English" },
  { name: "Para-Para.mp3", tag: "Tamil" },
  { name: "Perfect.mp3", tag: "English" },
  { name: "Unaku-Thaan.mp3", tag: "Tamil" }
];

const allTags = ["Tamil", "Hindi", "English"];

const audio = document.getElementById("audioPlayer");
const list = document.getElementById("playlist");

playlist.forEach((song, index) => {
  const li = document.createElement("li");
  li.textContent = song.name;
  li.onclick = () => playSong(index);
  list.appendChild(li);
});

let currentIndex = 0;
let tagRotation = []; 
let currentTagIndex = 0;

function playSong(index) {
  currentIndex = index;
  const firstTag = playlist[index].tag;

  if (tagRotation.length === 0) {
    tagRotation = [firstTag, ...allTags.filter(t => t !== firstTag)];
    currentTagIndex = 0;
    console.log("Tag rotation order: ", tagRotation);
  }

  audio.src = "songs/" + playlist[index].name;
  document.getElementById("nowPlaying").textContent = "Now Playing: " + playlist[index].name;
  audio.play();
}

audio.addEventListener("ended", () => {
  const currentTag = tagRotation[currentTagIndex];

  const songsOfCurrentTag = playlist
    .map((s, i) => ({ ...s, i }))
    .filter(s => s.tag === currentTag)
    .map(s => s.i);

  const currentPosInTag = songsOfCurrentTag.indexOf(currentIndex);

  if (currentPosInTag < songsOfCurrentTag.length - 1) {
    playSong(songsOfCurrentTag[currentPosInTag + 1]);
  } else {
    currentTagIndex = (currentTagIndex + 1) % tagRotation.length;
    const nextTag = tagRotation[currentTagIndex];
    const nextSongs = playlist
      .map((s, i) => ({ ...s, i }))
      .filter(s => s.tag === nextTag);

    if (nextSongs.length > 0) {
      playSong(nextSongs[0].i);
    }
  }
});