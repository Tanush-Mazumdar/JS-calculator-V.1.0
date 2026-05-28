document.addEventListener("DOMContentLoaded", function(){
    let num1 = document.getElementById("num1")
    let num2 = document.getElementById("num2")
    let add = document.getElementById("add")
    let subtract = document.getElementById("sub")
    let multiply = document.getElementById("mul")
    let divide = document.getElementById("div")

    let answer = document.getElementById("answer")

    add.addEventListener("click", function(){
        let number1 = Number(num1.value)
        let number2 = Number(num2.value)
        let sum = number1 + number2
        answer.innerText = sum
    })

    subtract.addEventListener("click", function(){
        let number1 = Number(num1.value)
        let number2 = Number(num2.value)
        let ans = number1 - number2
        answer.innerText = ans
    })

    multiply.addEventListener("click", function(){
        let number1 = Number(num1.value)
        let number2 = Number(num2.value)
        let ans = number1 * number2
        answer.innerText = ans
    })

    divide.addEventListener("click", function(){
        let number1 = Number(num1.value)
        let number2 = Number(num2.value)
        if (number2 === 0 && number1 !== 0){
            answer.innerText = "ooh teri jhalak asharfi"
        }
        else{
            let ans = number1 / number2
            answer.innerText = ans
        }
    })

const page_color = "#512D38"
document.body.style.backgroundColor = page_color
function changeColor(color){
    document.body.style.backgroundColor = color
}

add.addEventListener("mouseenter", () => {
    changeColor("green")
})

add.addEventListener("mouseleave", () => {
    changeColor(page_color)
})

subtract.addEventListener("mouseenter", () => {
    changeColor("red")
})
subtract.addEventListener("mouseleave",()=>{
    changeColor(page_color)
})

multiply.addEventListener("mouseenter", () => {
    changeColor("blue")
})
multiply.addEventListener("mouseleave",()=>{
    changeColor(page_color)
})

divide.addEventListener("mouseenter", () => {
    changeColor("orange")
})
divide.addEventListener("mouseleave",()=>{
    changeColor(page_color)
})
})

