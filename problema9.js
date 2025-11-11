const fs = require("fs");
const data = fs.readFileSync(0, "utf8").trim().split(/\s+/).map(Number);

let idx = 0;
const N = data[idx++];

const A0 = data[idx++];
const B0 = data[idx++];
const C0 = data[idx++];

let dpPrev = [Infinity, B0, B0 + C0];


for (let i = 1; i < N; i++) {
  const A = data[idx++];
  const B = data[idx++];
  const C = data[idx++];

  let dpCurr = [0, 0, 0];

  dpCurr[0] = Math.min(dpPrev[0], dpPrev[1]) + A;
  dpCurr[1] = Math.min(dpCurr[0], dpPrev[0], dpPrev[1], dpPrev[2]) + B;
  dpCurr[2] = Math.min(dpCurr[1], dpPrev[1], dpPrev[2]) + C;

  dpPrev = dpCurr;
}

console.log(dpPrev[1]);