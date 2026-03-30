//  assignment 1
let myScore = Number(prompt("Your Grade: "));
    if (myScore > 90){
        console.log("A");
    } else if (myScore >80){
        console.log("B");
    } else {
        console.log("C");
    }

// assignment 2 
let number = 2;
    while (number <= 2222222222){
        console.log(number);
        number = number * 10 +2
    }

// assignment 3
let num1 = 0;
let num2 = 1;
     for (let i = 1; i <= 5; i++){
        if (i === 1){
            console.log(num1);
        } else if (i === 2){
        } else{
                let next = num1 + num2;
                console.log(next);
                num1 = num2
                num2 = next
            }
     }