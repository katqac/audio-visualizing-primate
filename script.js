const mouth = document.querySelector(".mouth");
const input = document.querySelector("#audioInput");

input.addEventListener("change", function () {

    const file = input.files[0];

    console.log(file);

    const url = URL.createObjectURL(file);

    const audio = new Audio(url);

    audio.play();

});

mouth.style.height = "5px";