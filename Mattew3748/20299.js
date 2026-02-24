const fs = require('fs');
const input = fs.readFileSync('/dev/stdin').toString().trim().split('\n');

const [N, M, K] = input[0].split(' ').map(Number)
const data = input.slice(1).map(line => line.split(' ').map(Number));
let res = [];

for( item of data){
    if(item[0] < K || item[1] < K || item[2] < K) continue
    if((item[0]+item[1]+item[2]) >= M) res.push(item)
}

console.log(res.length);
console.log(res.flat().join(' '));