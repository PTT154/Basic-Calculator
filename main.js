function calculate() {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    const operators = document.querySelectorAll('input[name="operation"]');
    let math = '';
    for (let i = 0; i < operators.length; i++) {
        if (operators[i].checked) {
            math = operators[i].value;
        }
    }

    const result = checkOperators(math, Number(num1), Number(num2));

    if (math != undefined || num1 != '' || num2 != '') {
        document.querySelector('.card-body>div:last-child').classList.remove('hidden');
        document.querySelector('.card-body>div:last-child').innerHTML = num1 + " " + math + " " + num2 + " = " + result;
    }
}

function checkOperators(value, num1, num2) {
    switch (value) {
        case "+":
            return num1 + num2;

        case "-":
            return num1 - num2;

        case "*":
            return num1 * num2;

        case "/":
            if (num2 == 0) {
                alert("Number 2 phải là số khác 0")
            }
            return num1 / num2;
    }
}