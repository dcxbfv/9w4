// HTML
const selectDays = document.querySelector("#selectDays")
const link = document.querySelector("#link")
const copyBtn = document.querySelector("#copy")
const openBtn = document.querySelector("#open")
const URL = "https://dcxbfv.github.io/mylinks"

let programOne = document.querySelector("#program1")
let programTwo = document.querySelector("#program2")
let programThree = document.querySelector("#program3")

function selectDay(){
    if (selectDays.value === "شنبه"){
        programOne.textContent = "دینی"
        programTwo.textContent = "علوم"
        programThree.textContent = "هنر"
    }
    else if (selectDays.value === "یک شنبه"){
        programOne.textContent = "علوم"
        programTwo.textContent = "قرآن"
        programThree.textContent = "فردی"
    }
    else if (selectDays.value === "دو شنبه"){
        programOne.textContent = "ریاضی"
        programTwo.textContent = "مطالعات" 
        programThree.textContent = "زیان"
    }
    else if (selectDays.value === "سه شنبه"){
        programOne.textContent = "ورزش"
        programTwo.textContent = "عربی"
        programThree.textContent = "املا و انشا"
    }
    else if (selectDays.value === "چهارشنبه"){
        programOne.textContent = "ریاضی"
        programTwo.textContent = "کار و فناوری"
        programThree.textContent = "دفایی"
    }
    else {
        alert("لطفا یک روز معتبر را وارد کنید!")
    }
}
let index = 0
function writeLink() {
    if (index < URL.length){
        link.textContent += URL[index]
        index++

        setTimeout(writeLink, 80)
    }
}
writeLink()
document.querySelector("#resetWriting").addEventListener("click", () => {
    link.textContent = ""
    index = 0
    writeLink()
})

selectDays.addEventListener("change", selectDay)

// Copy or open the link
openBtn.addEventListener("click", function() {
    window.open(link.textContent)
})
copyBtn.addEventListener("click", async function() {
    try {
        await navigator.clipboard.writeText(link.textContent)
        alert("Copy successful! ✅")
    }
    catch (error){
        alert("Copy failed! ❌")
    }
})