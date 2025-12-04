// While1 

let A1 = 20, B1 = 7;
let count1 = 0;
let Atemp = A1;

while (Atemp >= B1) {
    Atemp -= B1;
    count1++;
}
console.log("While1: kesmalar soni =", count1);

// done

// While2

let A2 = 23, B2 = 4;
let cnt = 0;
let As = A2;

while (As >= B2) {
    As -= B2;
    cnt++;
}
console.log("While2: joylashish soni =", cnt);

// done

// While3

let N3 = 17, K3 = 5;
let T3 = N3;

while (T3 >= K3) T3 -= K3;

console.log("While3:", T3);

// done

// While4

let n4 = 81;
let temp4 = n4;

while (temp4 % 3 === 0) {
    temp4 /= 3;
}
console.log("While4:", temp4 === 1 ? "3 ning darajasi" : "Emas");

// done

// While5

let n5 = 32;
let k5 = 0;
let t5 = 1;

while (t5 < n5) {
    t5 *= 2;
    k5++;
}

console.log("While5: k =", k5);

// done

// While6

let n6 = 10;
let res6 = 1;
let i6 = n6;

while (i6 > 1) {
    res6 *= i6;
    i6 -= 2;
}
console.log("While6:", res6);

// done

// While7

let n7 = 20;
let k7 = 1;

while (k7 * k7 <= n7) k7++;

console.log("While7:", k7);

// done

// While8

let n8 = 50;
let k8 = 1;

while ((k8 + 1) * (k8 + 1) <= n8) k8++;

console.log("While8:", k8);

// done

// While9

let n9 = 100;
let k9 = 0;
let t9 = 1;

while (t9 <= n9) {
    t9 *= 3;
    k9++;
}
console.log("While9:", k9);

// done

// While10

let n10 = 200;
let k10 = 0;
let t10 = 1;

while (t10 * 3 < n10) {
    t10 *= 3;
    k10++;
}
console.log("While10:", k10);

// done

// While11

let n11 = 20;
let k11 = 0;
let s11 = 0;

while (s11 < n11) {
    k11++;
    s11 += k11;
}
console.log("While11: k =", k11, "Yig‘indi =", s11);

// done

// While12

let n12 = 20;
let k12 = 0;
let s12 = 0;

while (true) {
    if (s12 + (k12 + 1) >= n12) break;
    k12++;
    s12 += k12;
}
console.log("While12:", k12, s12);

// done

// While13

let n13 = 3;
let k13 = 0;
let s13 = 0;

while (s13 < n13) {
    k13++;
    s13 += 1 / k13;
}
console.log("While13: k =", k13, "yig‘indi =", s13);

// done

// While14

let n14 = 3;
let k14 = 0;
let s14 = 0;

while (true) {
    if (s14 + 1 / (k14 + 1) >= n14) break;
    k14++;
    s14 += 1 / k14;
}
console.log("While14:", k14, s14);

// done

// While16

let p = 10; 
let kun = 1;
let masofa = 10;
let jami = 10;

while (jami < 200) {
    masofa = masofa + masofa * (p / 100);
    jami += masofa;
    kun++;
}
console.log("While16:", kun, "kunda 200 km dan oshadi.");

// done

// While17

let n = 17;
let m = 5;
let temp = n;

while (temp >= m) {
    temp = temp - m;
}
console.log("While17: qoldiq =", temp);

// done

// While18

let num18 = 12345;
let reverse = 0;

while (num18 > 0) {
    reverse = reverse * 10 + (num18 % 10);
    num18 = Math.floor(num18 / 10);
}
console.log("While18:", reverse);

// done

// While19

let num19 = 54321;
let sum = 0;
let count = 0;

while (num19 > 0) {
    sum += num19 % 10;
    num19 = Math.floor(num19 / 10);
    count++;
}
console.log("While19: Yig‘indi =", sum, "Raqamlar soni =", count);

// done

// While20

let num20 = 507341;
let hasTwo = false;

while (num20 > 0) {
    if (num20 % 10 === 2) {
        hasTwo = true;
        break;
    }
    num20 = Math.floor(num20 / 10);
}
console.log("While20:", hasTwo ? "Ha, 2 bor" : "Yo‘q, 2 yo‘q");