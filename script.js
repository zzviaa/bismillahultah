const slides = document.querySelectorAll(".slide");

const music = document.getElementById("bgMusic");

let currentSlide = 0;

/* TAMPILKAN */

function showSlide(index){

    slides.forEach(slide => {

        slide.classList.remove("active");

    });

    slides[index].classList.add("active");

}

/* NEXT */

function nextSlide(){

    if(currentSlide < slides.length - 1){

        currentSlide++;

        showSlide(currentSlide);

    }

}

/* PREV */

function prevSlide(){

    if(currentSlide > 0){

        currentSlide--;

        showSlide(currentSlide);

    }

}

/* MUSIC */

function startMusic(){

    music.play();

}

/* AWAL */

showSlide(currentSlide);