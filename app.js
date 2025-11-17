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
    let exp = expression.replace(/÷/g, '/').replace(/x/g, '*') .replace(/\^/g, '**');
    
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
function square(){
    let value=displ.innerText;
    //console.log(value)
    let result=value **2;
     //console.log(result);
     displ.innerText=result;
     addHistory(`${value}²`,result)

}
function root(){
    let valueRoot=displ.innerText;
    //console.log(value)
    let resultRoot=Math.sqrt(valueRoot)
     //console.log(result);
     displ.innerText=resultRoot;
     addHistory(`√${valueRoot}`,resultRoot)

}
function pi(){
    let pi=displ.innerText
    if(pi==="0"){
        displ.innerText=Math.PI;
        //console.log(displ.innerText=Math.PI);
        
    }
    else{
        resultPi=eval(pi + "*" + Math.PI);
        displ.innerText=resultPi
    }
    addHistory(`${pi}π`,resultPi)
}