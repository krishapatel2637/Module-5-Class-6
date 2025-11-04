function add(a, b)
{
    return a + b;
}
function sub(a, b) {
    return a - b;
}
function mul(a, b) {
    return a * b;
}
function div(a, b) {
    return a / b;
}
function calculate() 
{
    var Num1 = parseInt(document.getElementById("Num1").value);
    var Num2 = parseInt(document.getElementById("Num2").value);
    var Operator = document.getElementById("Operator").value;
    if(Operator=="+")
    {
     alert("Your result is: " + add(Num1, Num2));
    }
    else if(Operator=="-")
    {
     alert("Your result is: " + (Num1 - Num2));
    }
    else if(Operator=="*")
    {
     alert("Your result is: " + (Num1 * Num2));
    }
    else if(Operator=="/")
    {
     alert("Your result is: " + (Num1 / Num2));
    }
    else
    {
        alert("Invalid Operator");
    }
}