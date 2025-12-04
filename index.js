// case 1
let a = 4;

switch (a) {
    case 1:
        console.log("Dushanba")
        break;
    case 2:
        console.log("Seshanba")
        break;
    case 3:
        console.log("Chorshanba")
        break;
    case 4:
        console.log("Payshanba")
        break;
    case 5:
        console.log("Juma")
        break;
    case 6:
        console.log("Shanba")
        break;
    case 7:
        console.log("Yakshanba")
        break;
    default:
        console.log("Noto'g'ri! iltimos 1 dan 7 gacha bo'lgan son kiriting")
}

// done


// case 2

let K = 4;

switch (K) {
    case 1:
        console.log("yomon")
        break;
    case 2:
        console.log("qoniqarsiz")
        break;
    case 3:
        console.log("qoniqarli")
        break;
    case 4:
        console.log("yaxshi")
        break;
    case 5:
        console.log("a'lo")
        break;
    default:
        console.log("Noto'g'ri! iltimos 1 dan 5 gacha bo'lgan son kiriting")
}

// done

// case 3
let oy = 2;

switch (oy) {
    case 12:
    case 1:
    case 2:
        console.log("Qish");
        break;

    case 3:
    case 4:
    case 5:
        console.log("Bahor");
        break;

    case 6:
    case 7:
    case 8:
        console.log("Yoz");
        break;

    case 9:
    case 10:
    case 11:
        console.log("Kuz");
        break;

    default:
        console.log("Noto'g'ri oy raqami!");
}

// done

// case 4
let oyRaqami = 2;

switch (oyRaqami) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 11:
        console.log("31 kun");
        break;

    case 4: case 6: case 9: case 12:
        console.log("30 kun");
        break;

    case 2:
        console.log("28 yoki 29 kun");
        break;

    default:
        console.log("Noto‘g‘ri oy raqami!");
}

// done

// case 5
let A = 10;
let B = 5;
let amal = 3;

switch (amal) {
    case 1:
        console.log(A + B);
        break;

    case 2:
        console.log(A - B);
        break;

    case 3:
        console.log(A * B);
        break;

    case 4:
        console.log(A / B);
        break;

    default:
        console.log("Noto'g'ri amal!");
}

// done

// case 6
let birlik = 2;   // 1-desimetr, 2-km, 3-m, 4-mm, 5-sm
let uzunlik = 5;  // son

switch (birlik) {
    case 1:
        console.log(uzunlik * 0.1 + " metr");
        break;
    case 2:
        console.log(uzunlik * 1000 + " metr");
        break;
    case 3:
        console.log(uzunlik + " metr");
        break;
    case 4:
        console.log(uzunlik * 0.001 + " metr");
        break;
    case 5:
        console.log(uzunlik * 0.01 + " metr");
        break;
    default:
        console.log("Noto'g'ri birlik!");
}

// done

// case 7
let birlikW = 4; // 1-kg, 2-mg, 3-g, 4-tonna, 5-sentner
let ogirlik = 3;

switch (birlikW) {
    case 1:
        console.log(ogirlik + " kg");
        break;
    case 2:
        console.log(ogirlik * 0.000001 + " kg");
        break;
    case 3:
        console.log(ogirlik * 0.001 + " kg");
        break;
    case 4:
        console.log(ogirlik * 1000 + " kg");
        break;
    case 5:
        console.log(ogirlik * 100 + " kg");
        break;
    default:
        console.log("Noto'g'ri birlik!");
}

// done

// case 8
let D = 15;
let M = 3;

switch (M) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        if (D <= 31) console.log(D + "-" + M);
        else console.log("Noto'g'ri kun!");
        break;

    case 4: case 6: case 9: case 11:
        if (D <= 30) console.log(D + "-" + M);
        else console.log("Noto'g'ri kun!");
        break;

    case 2:
        if (D <= 28) console.log(D + "-" + M);
        else console.log("Noto'g'ri kun! (Kabisa emas)");
        break;

    default:
        console.log("Noto'g'ri oy!");
}

// done

// case 9
let d = 28;
let m = 2;

function kunlarSon(oy) {
    switch (oy) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12: return 31;
        case 4: case 6: case 9: case 11: return 30;
        case 2: return 28; // kabisa emas
    }
}

let kun = kunlarSon(m);

if (d < kun) {
    console.log((d + 1) + "-" + m);
} else {
    console.log("1-" + (m + 1));
}

// done

// case 10
let yoNalish = "S"; // S - shimol, J - janub, Q - sharq, G - g'arb
let buyruq = 2;     // 0 - oldinga, 1 - chapga, 2 - o'ngga

switch (yoNalish) {
    case "S":
        if (buyruq == 0) console.log("Shimol");
        if (buyruq == 1) console.log("G'arb");
        if (buyruq == 2) console.log("Sharq");
        break;

    case "J":
        if (buyruq == 0) console.log("Janub");
        if (buyruq == 1) console.log("Sharq");
        if (buyruq == 2) console.log("G'arb");
        break;

    case "Q":
        if (buyruq == 0) console.log("Sharq");
        if (buyruq == 1) console.log("Shimol");
        if (buyruq == 2) console.log("Janub");
        break;

    case "G":
        if (buyruq == 0) console.log("G'arb");
        if (buyruq == 1) console.log("Janub");
        if (buyruq == 2) console.log("Shimol");
        break;

    default:
        console.log("Noto'g'ri yo'nalish!");
}

// done
