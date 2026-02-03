
//23. Reverse a string
let string = "jass";
let reverse = "";

let n = string.length-1;
for(let i = n;i>=0;i--){
    reverse = reverse+string[i];
}

console.log(reverse);