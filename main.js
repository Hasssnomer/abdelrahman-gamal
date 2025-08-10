const allImages = document.querySelectorAll(".icons img")
let img = document.querySelector('.big');


allImages.forEach(function (val,i) {
     val.addEventListener("click", function () {
        img.setAttribute("src", "./"+i+".png")
     })
})