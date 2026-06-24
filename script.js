let textarea=document.querySelector("textarea")
let button=document.querySelector("button")
let result=document.querySelector("#result")
function translateText(){
    const text = textarea.value.trim()
    if (text === "") {
            result.innerHTML = "Будь ласка, введіть текст!";
            return;
        }

}
button.addEventListener("click",translateText)