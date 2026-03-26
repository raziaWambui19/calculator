let historyLog = [];
function calculator(num1, num2, operator) {
    let result;

    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                console.log("Error: cannot divide by zero");
                return;
            }
            result = num1 / num2;
            break;
        default:
            console.log("invalid operator");


    }
    let record = `${num1} ${operator} ${num2} = ${result}`;
    historyLog.push(record);

    console.log("result:", result);

}

function showHistory(){
    if (historyLog.length === 0) {
        console.log("no claculation yet");
        return;
    }
    console.log("\calculation history:");
    historyLog.forEach((entry,index) =>{
        console.log(`${index + 1}. ${entry}`);
    });
}

calculator(10, 5, '+');
calculator(20, 5, '-');
calculator(9, 7, '*');
calculator(24, 3, '/');

showHistory();