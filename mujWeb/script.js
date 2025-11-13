const head = document.getElementById("head");

function mrkej() {
    head.src = "img/costume2.svg"; // napůl zavřené
        setTimeout(() => {
            head.src = "img/costume4(1).svg"; // zavřené
            setTimeout(() => {
                head.src = "img/costume2.svg"; // napůl otevřené
                setTimeout(() => {
                    head.src = "img/costume1.svg"; // otevřené
                }, 100); // rychlé otevření
            }, 500);
    }, 100);
    
}

// Smyčka mrkání každých 5 sekund
setInterval(mrkej, 5000);


//</span>free-time baker/<span></span><span>bad runner</span
//BACHA PRIDANO!!
document.addEventListener("DOMContentLoaded", () => {
  const phrases = ["student IT", "amateur baker", "bad runner"];
  let index = 0;
  const textEl = document.getElementById("zmena-textu");

  function changeText() {
    textEl.classList.add("fade-out"); // fade out starý text

    setTimeout(() => {
      index = (index + 1) % phrases.length;
      textEl.textContent = phrases[index];
      textEl.classList.remove("fade-out"); // fade in nový text
    }, 500); // délka fade
  }

  setInterval(changeText, 2500); // každých 10 s mění text
});

//SLIDER Z W3C
let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  
  slides[slideIndex-1].style.display = "block";
  
}



//KARTY OPACITY
// Vybere všechny karty, které se mají animovat
const cards = document.querySelectorAll('.karta');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show');
    }
  });
}, {
  threshold: 0.2 // kolik procent karty musí být vidět, aby se spustila animace
});

// každou kartu "pozorujeme"
cards.forEach(card => {
  observer.observe(card);
});





/*scroll*/
const sections = document.querySelectorAll('body > div');
let isScrolling = false;
let currentIndex = 0;

function scrollToSection(index) {
    if (index < 0 || index >= sections.length) return;
    isScrolling = true;
    sections[index].scrollIntoView({ behavior: 'smooth' });

    // blokujeme další scroll, dokud animace neskončí
    setTimeout(() => {
        isScrolling = false;
    }, 700); // délka animace v ms
}

window.addEventListener('wheel', (e) => {
    e.preventDefault(); // zastaví defaultní scroll
    if (isScrolling) return;

    if (e.deltaY > 0) {
        // dolů
        if (currentIndex < sections.length - 1) {
            currentIndex++;
            scrollToSection(currentIndex);
        }
    } else {
        // nahoru
        if (currentIndex > 0) {
            currentIndex--;
            scrollToSection(currentIndex);
        }
    }
}, { passive: false });



