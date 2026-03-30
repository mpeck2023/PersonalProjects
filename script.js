const colorBtn = document.getElementById("colorBtn");
const rangeInput = document.getElementById("slider");

// let face = [
// '                    ....                      ',
// '               .-+-------:--.                 ',
// '             .+@@@####+++++##+:               ',
// '            -@@@@#####++++#####+.             ',
// '           -@@@#######++++++#####:            ',
// '          .+@###########++++++###-            ',
// '          -#@##############+++###+:           ',
// '          -#######################-           ',
// '          -#@#+++++#######+++++###-           ',
// '          :@#-:....-+++++-:...:-+#:           ',
// '         --@#--:. .:--+--:...:--+#:.          ',
// '         --@+-::. ..:-#+-... :.:-#--          ',
// '         :-@##+---:--###--:::---+@-.          ',
// '          -@###++++##@###++---++#@-           ',
// '          .+####++++#@###+++++++##:           ',
// '          .-###+++--#####+-+++++#--           ',
// '           -+###+--: :::..--+++##--           ',
// '           :-##+:          .-++++-            ',
// '           .:--+   .......  .-+---            ',
// '            :..   .::...:::  -:.-             ',
// '             .     ..   .:     -              ',
// '                              .-              ',
// '              :               :               ',
// '             -+-.            :+:              ',
// '            -++--.         .-+###-.           ',
// '          +:::-:..         ..:-+##+#-         ',
// '       .--#.::..              .-+@@@@@+-      '
// ];                     

// asciiArt.innerHTML = newLine(face);

colorBtn.onclick = () => {
    rangeInput.style.display="flex";
    colorBtn.innerHTML = "-";
}

function firstClick() {
    rangeInput.style.display="none";
    colorBtn.innerHTML = "+";
    colorBtn.removeEventListener("click", firstClick);
    colorBtn.addEventListener("click", secondClick);
}

function secondClick() {
    colorBtn.removeEventListener("click", secondClick);
    colorBtn.addEventListener("click", firstClick);
}

colorBtn.addEventListener("click", firstClick);

const root = document.documentElement;

function setHue() {
  root.style.setProperty('--hue', rangeInput.value);
}

rangeInput.addEventListener('input', function(){
  setHue();
});

// Start story
setHue()
showPassage("Intro");