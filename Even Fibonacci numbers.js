// let evenFib = (limit) => {
//     let sum = 2;
//     let prevNum = 1;
//     let end = 2;
//     while (end < limit) {
//         let currentNum = end * 4 + prevNum;
//         sum += currentNum;
//         prevNum = end;
//         end = currentNum;
//         console.log(currentNum);
        
//         let currentNum = prevNum + end;
//         if (currentNum % 2 == 0) {
//             sum += currentNum;
//         };
//         prevNum = end;
//         end = currentNum;
//         console.log(currentNum);
        
//     };
//     return sum;
// }

let evenFib = (limit) => {
    let sum = 2;
    let prevNum = 0;
    let end = 2;
    let currentNum = 0;
    while (true) {
        currentNum = end * 4 + prevNum;
        if(currentNum > limit) {
            break;
        };
        sum += currentNum;
        prevNum = end;
        end = currentNum;
    };
    return sum;
}
console.log(evenFib(4000000));
