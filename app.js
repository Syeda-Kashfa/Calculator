let displ = document.getElementById("disp");

function call(value) {
    if (displ.innerText == "0") {
        displ.innerText = value
    }
    else {
        console.log(displ.innerText += value);

    }
}

function clr() {
    //console.log("run");

    displ.innerText = "0"
}
function del() {
    //console.log("run");

    displ.innerText = displ.innerText.slice(0, -1)
}
function calculate() {
    let expression = displ.innerText;
    let exp = expression.replace(/÷/g, '/').replace(/x/g, '*');

    try {
        let result = eval(exp);
        if (isNaN(result)) throw "Error"
        displ.innerText = result

        addHistory(expression, result)
    }


    catch {
        displ.innerText = 'Error'
    }
}
let list = document.getElementById("list")
let btnHist = document.getElementById("clrhistory")

function addHistory(expression, result) {
    let item = document.createElement('div');
    item.className = "hist-item"
    item.innerHTML = `${expression} = <span>${result}</span>`;
    list.prepend(item)

}
btnHist.addEventListener("click", function () {
    list.innerHTML = "";
})

