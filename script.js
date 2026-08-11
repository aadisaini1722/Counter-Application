const body = document.getElementsByTagName("body");
let count = document.getElementById("count");
const plus = document.getElementById("addition");
const minus = document.getElementById("subtraction");
const reset = document.getElementById("reset");
const setCount = document.getElementById("set-count");
const pink = document.getElementById("pink");
const green = document.getElementById("green");
const darkpink = document.getElementById("darkpink");
const lightblue = document.getElementById("lightblue");
const darkblue = document.getElementById("darkblue");
const babypink = document.getElementById("babypink");
const yellow = document.getElementById("yellow");
const applegreen = document.getElementById("applegreen");
const blue = document.getElementById("blue");
const purple = document.getElementById("purple");
const red = document.getElementById("red");
const white = document.getElementById("white");
const popupContent2 = document.getElementById("popup-content2");
const popup2 = document.getElementById("popup2");
const popup = document.getElementById("popup");
const popupContent = document.getElementById("popup-content");
const toggle = document.getElementById("toggleBtn");
const divpop = document.getElementById("divpop");
const maxInput =document.getElementById("max-input");

let number = 0;
let max=0;
let isMaxEnable=false;


plus.addEventListener("click", () => {
    
    if(isMaxEnable){
        if(number<max){
            number++;
        }else{
            alert("limit is reached")
        }
    }else{
        number++;
    }
    count.textContent = number;
    minus.classList = "minus"
    count.style.marginLeft = 0;
});

minus.addEventListener("click", () => {
    if (number > 0) {
        number--;
        count.textContent = number;

    }
    if (number == 0) {
        minus.classList = "sub"
        count.style.marginLeft = "70px";
    }

});

reset.addEventListener("click", () => {
    number = 0;
    count.textContent = number;
    minus.classList = "display"
    count.style.marginLeft = "70px";

});

function openPopup() {
    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

function openPopup2() {
    document.getElementById("popup2").style.display = "flex";
}

function closePopup2() {
    document.getElementById("popup2").style.display = "none";
}


setCount.addEventListener("change", (e) => {
    number = e.target.value;
    count.textContent = number;
})


pink.addEventListener("click", () => {
    document.body.style.backgroundColor = "pink";
    minus.style.backgroundColor = "pink";
    plus.style.backgroundColor = "pink";
    popup2.style.backgroundColor = "pink";
    popupContent2.style.backgroundColor = "pink";
    popup.style.backgroundColor = "pink";
    popupContent.style.backgroundColor = "pink";




});
darkpink.addEventListener("click", () => {
    document.body.style.backgroundColor = "rgb(207, 5, 252)";
    minus.style.backgroundColor = "rgb(207, 5, 252)";
    plus.style.backgroundColor = "rgb(207, 5, 252)";
    popup2.style.backgroundColor = "rgb(207, 5, 252)";
    popupContent2.style.backgroundColor = "rgb(207, 5, 252)";
    popup.style.backgroundColor = "rgb(207, 5, 252)";
    popupContent.style.backgroundColor = "rgb(207, 5, 252)";

});
green.addEventListener("click", () => {
    document.body.style.backgroundColor = "rgb(6, 253, 158)";
    minus.style.backgroundColor = "rgb(6, 253, 158)";
    plus.style.backgroundColor = "rgb(6, 253, 158)";
    popup2.style.backgroundColor = "rgb(6, 253, 158)";
    popupContent2.style.backgroundColor = "rgb(6, 253, 158)";
    popup.style.backgroundColor = "rgb(6, 253, 158)";
    popupContent.style.backgroundColor = "rgb(6, 253, 158)";

});
lightblue.addEventListener("click", () => {
    document.body.style.backgroundColor = "rgb(8, 238, 223)";
    minus.style.backgroundColor = "rgb(8, 238, 223)";
    plus.style.backgroundColor = "rgb(8, 238, 223)";
    popup2.style.backgroundColor = "rgb(8, 238, 223)";
    popupContent2.style.backgroundColor = "rgb(8, 238, 223)";
    popup.style.backgroundColor = "rgb(8, 238, 223)";
    popupContent.style.backgroundColor = "rgb(8, 238, 223)";

});
darkblue.addEventListener("click", () => {
    document.body.style.backgroundColor = "rgb(24, 4, 247)";
    minus.style.backgroundColor = "rgb(24, 4, 247)";
    plus.style.backgroundColor = "rgb(24, 4, 247)";
    popup2.style.backgroundColor = "rgb(24, 4, 247)";
    popupContent2.style.backgroundColor = "rgb(24, 4, 247)";
    popup.style.backgroundColor = "rgb(24, 4, 247)";
    popupContent.style.backgroundColor = "rgb(24, 4, 247)";

});
babypink.addEventListener("click", () => {
    document.body.style.backgroundColor = "rgb(243, 146, 146)";
    minus.style.backgroundColor = "rgb(243, 146, 146)";
    plus.style.backgroundColor = "rgb(243, 146, 146)";
    popup2.style.backgroundColor = "rgb(243, 146, 146)";
    popupContent2.style.backgroundColor = "rgb(243, 146, 146)";
    popup.style.backgroundColor = "rgb(243, 146, 146)";
    popupContent.style.backgroundColor = "rgb(243, 146, 146)";

});
yellow.addEventListener("click", () => {
    document.body.style.backgroundColor = "rgb(250, 202, 8)";
    minus.style.backgroundColor = "rgb(250, 202, 8)";
    plus.style.backgroundColor = "rgb(250, 202, 8)";
    popup2.style.backgroundColor = "rgb(250, 202, 8)";
    popupContent2.style.backgroundColor = "rgb(250, 202, 8)";
    popup.style.backgroundColor = "rgb(250, 202, 8)";
    popupContent.style.backgroundColor = "rgb(250, 202, 8)";



});
applegreen.addEventListener("click", () => {
    document.body.style.backgroundColor = "rgb(26, 232, 15)";
    minus.style.backgroundColor = "rgb(26, 232, 15)";
    plus.style.backgroundColor = "rgb(26, 232, 15)";
    popup2.style.backgroundColor = "rgb(26, 232, 15)";
    popupContent2.style.backgroundColor = "rgb(26, 232, 15)";
    popup.style.backgroundColor = "rgb(26, 232, 15)";
    popupContent.style.backgroundColor = "rgb(26, 232, 15)";

});
blue.addEventListener("click", () => {
    document.body.style.backgroundColor = "rgb(74, 63, 238)";
    minus.style.backgroundColor = "rgb(74, 63, 238)";
    plus.style.backgroundColor = "rgb(74, 63, 238)";
    popup2.style.backgroundColor = "rgb(74, 63, 238)";
    popupContent2.style.backgroundColor = "rgb(74, 63, 238)";
    popup.style.backgroundColor = "rgb(74, 63, 238)";
    popupContent.style.backgroundColor = "rgb(74, 63, 238)";

});
purple.addEventListener("click", () => {
    document.body.style.backgroundColor = "purple";
    minus.style.backgroundColor = "purple";
    plus.style.backgroundColor = "purple";
    popup2.style.backgroundColor = "purple";
    popupContent2.style.backgroundColor = "purple";
    popup.style.backgroundColor = "purple";
    popupContent.style.backgroundColor = "purple";

});
red.addEventListener("click", () => {
    document.body.style.backgroundColor = "rgb(250, 6, 6)";
    minus.style.backgroundColor = "rgb(250, 6, 6)";
    plus.style.backgroundColor = "rgb(250, 6, 6)";
    popup2.style.backgroundColor = "rgb(250, 6, 6)";
    popupContent2.style.backgroundColor = "rgb(250, 6, 6)";
    popup.style.backgroundColor = "rgb(250, 6, 6)";
    popupContent.style.backgroundColor = "rgb(250, 6, 6)";

});
white.addEventListener("click", () => {
    document.body.style.backgroundColor = "rgb(244, 6, 117)";
    minus.style.backgroundColor = "rgb(244, 6, 117)";
    plus.style.backgroundColor = "rgb(244, 6, 117)";
    popup2.style.backgroundColor = "rgb(244, 6, 117)";
    popupContent2.style.backgroundColor = "rgb(244, 6, 117)";
    popup.style.backgroundColor = "rgb(244, 6, 117)";
    popupContent.style.backgroundColor = "rgb(244, 6, 117)";

});



toggle.addEventListener("change", () => {
    // console.log(toggle.checked);
    if (toggle.checked == true) {
        divpop.style.display = "flex";
        isMaxEnable=true;

    } else {
        divpop.style.display = "none";
         isMaxEnable=false;

    }
});
maxInput.addEventListener("change",(e) =>{
    let value=e.target.value;
    if(value>0){
        max=value;

    }
})

