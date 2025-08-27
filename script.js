document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navLinks.forEach((l) => l.classList.remove("active"));
      this.classList.add("active");
    });
  });
});
const player = new Plyr("#quranPlayer");

function playAudio(file, surahName) {
  player.source = {
    type: "audio",
    sources: [
      {
        src: file,
        type: "audio/mp3",
      },
    ],
  };
  player.play();
}
