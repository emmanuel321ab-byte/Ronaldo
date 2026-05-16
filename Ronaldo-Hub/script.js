// MAIN SLIDESHOW


    let miniSlides = document.querySelectorAll(".mini-slide");
    let miniIndex = 0;

    function miniSlider() {

      miniSlides.forEach(slide => {
        slide.classList.remove("active-mini");
      });

      miniIndex++;

      if (miniIndex >= miniSlides.length) {
        miniIndex = 0;
      }

      miniSlides[miniIndex].classList.add("active-mini");

    }

    setInterval(miniSlider, 3000);

 

    let slides = document.querySelectorAll(".slide");
    let index = 0;

    function showSlides() {

      slides.forEach(slide => {
        slide.classList.remove("active");
      });

      index++;

      if (index >= slides.length) {
        index = 0;
      }

      slides[index].classList.add("active");
    }

    setInterval(showSlides, 3000);

 
    const videos = document.querySelectorAll("video");

    window.addEventListener("scroll", () => {

      videos.forEach(video => {

        const rect = video.getBoundingClientRect();

        if (rect.bottom < 0 || rect.top > window.innerHeight) {

          video.pause();

        }

      });

    });
