// let numArr = [12, 3, 21, 34, 11];

// numArr.push(1100);
// numArr.pop();
// numArr.shift();
// console.log(numArr);
// ========================

// let ismlar = [
//   "Omadbek",
//   "Sardorbek",
//   "Xilolaxon",
//   "Jumanazar",
//   "Abdulloh",
//   "Isfandiyor",
//   "Umidjon",
//   "Zohidjon",
//   "Dostonbek",
//   "Inomjon",
//   "Shahzodbek",
//   "Matliba",
//   "Xidoyatxon",
//   "Zayniddin",
// ];

// function detection(ismlar) {
//   let endBek = [];
//   let endXon = [];
//   let endJon = [];
//   let endNone = [];

//   for (let i of ismlar) {
//     if (typeof i === "string") {
//       if (i.endsWith("bek")) {
//         endBek.push(i);
//       } else if (i.endsWith("xon")) {
//         endXon.push(i);
//       } else if (i.endsWith("jon")) {
//         endJon.push(i);
//       } else {
//         endNone.push(i);
//       }
//     }
//   }

//   console.log(`Bek - ${endBek}`);
//   console.log(`Xon - ${endXon}`);
//   console.log(`Jon - ${endJon}`);
//   console.log(`Others - ${endNone}`);
// }
// detection(ismlar);
// =======================================

// let nums = [2, 3, 455, 66, 6, 6, 6];

// function Yegindi(nums) {
//   let sum = 0;

//   for (let i of nums) {
//     if (typeof i === "number") {
//       sum += i;
//     }
//   }

//   return sum;
// }
// console.log(Yegindi(nums));
// =======================================

// let num2 = [2, "ss", 3, 45, "salom", 66, 6, "hi", 6, 6];

// function Slice(num2) {
//   let strs = [];
//   let nums = [];

//   for (let i of num2) {
//     if (typeof i === "string") {
//       strs.push(i);
//     } else if (typeof i === "number") {
//       nums.push(i);
//     }
//   }
//   console.log(`Numbers - ${nums}`);
//   console.log(`Strings - ${strs}`);
// }

// Slice(num2);
// =============================================

// let num3 = [1, 2, 33, 44, 5, 6, 6, 7, 7, 87];

// function NumsDetection(num3) {
//   let raqamlar = [];
//   let juft = [];
//   let toq = [];

//   for (let i of num3) {
//     if (typeof i === "number") {
//       raqamlar.push(i ** 2);
//       if (i % 2 == 0) {
//         juft.push(i);
//       } else if (i % 2 != 0) {
//         toq.push(i);
//       }
//     }
//   }

//   console.log(`raqamlar - ${raqamlar}`);
//   console.log(`Juftlar - ${juft}`);
//   console.log(`Toqlar - ${toq}`);
// }

// NumsDetection(num3);

//////////////////// UYGA VAZIFA /////////////////
//1
// function engKatta(arr) {
//   let biggest = arr[0];

//   for (let i of arr) {
//     if (biggest < i) {
//       biggest = i;
//     }
//   }

//   console.log(biggest);
// }

// engKatta([3, 7, 1, 77, 14, 99, 23, 56]);
// ==============================

//2
// function engKichik(arr) {
//   let min = arr[0];

//   for (let i of arr) {
//     if (i < min) {
//       min = i;
//     }
//   }

//   console.log(min);
// }

// engKichik([3, 7, 1, 77, 14, 99, 23, 56]);
// ===============================

//3
// function juftlar(arr) {
//   let res = [];

//   for (let i of arr) {
//     if (i % 2 === 0) {
//       res.push(i);
//     }
//   }

//   console.log(res);
// }
// juftlar([3, 7, 1, 77, 14, 99, 23, 56]);
// ===============================

//4
// function toqlar(arr) {
//   let res = [];

//   for (let i of arr) {
//     if (i % 2 !== 0) {
//       res.push(i);
//     }
//   }

//   console.log(res);
// }
// juftlar([3, 7, 1, 77, 14, 99, 23, 56]);
// =================================

//5
// function musbat(arr) {
//   let res = [];

//   for (let i of arr) {
//     if (i > 0) {
//       res.push(i);
//     }
//   }

//   console.log(res);
// }
// musbat([3, 7, 1, 77, 14, 99, 23, 56]);
// ===============================

//6
// function manfiy(arr) {
//   let res = [];

//   for (let i of arr) {
//     if (i < 0) {
//       res.push(i);
//     }
//   }

//   console.log(res);
// }
// manfiy([3, 7, 1, 77, 14, 99, 23, 56]);
// =======================================

//7
// function yigindi(arr) {
//   let sum = 0;

//   for (let i of arr) {
//     sum += i;
//   }

//   console.log(sum);
// }
// yigindi([3, 7, 1, 77, 14, 99, 23, 56]);
// ===============================

//8
// function orta(arr) {
//   let sum = 0;

//   for (let i of arr) {
//     sum += i;
//   }

//   console.log(sum / arr.length);
// }
// orta([3, 7, 1, 77, 14, 99, 23, 56]);
// ===============================

//9
// function juftSoni(arr) {
//   let count = 0;

//   for (let i of arr) {
//     if (i % 2 === 0) count++;
//   }

//   console.log(count);
// }
// juftSoni([3, 7, 1, 77, 14, 99, 23, 56]);
// ===============================

//10
// function toqSoni(arr) {
//   let count = 0;

//   for (let i of arr) {
//     if (i % 2 !== 0) count++;
//   }

//   console.log(count);
// }
// toqSoni([3, 7, 1, 77, 14, 99, 23, 56]);
// ===============================

//11
// function musbatSoni(arr) {
//   let count = 0;

//   for (let i of arr) {
//     if (i > 0) count++;
//   }

//   console.log(count);
// }
// musbatSoni([3, 7, 1, 77, 14, 99, 23, 56]);
// ===============================

//12
// function manfiySoni(arr) {
//   let count = 0;

//   for (let i of arr) {
//     if (i < 0) count++;
//   }

//   console.log(count);
// }
// manfiySoni([3, 7, 1, 77, 14, 99, 23, 56]);
// ===============================

//13
// function katta(arr) {
//   let res = [];

//   for (let i of arr) {
//     res.push(i.toUpperCase());
//   }

//   console.log(res);
// }
// katta([3, 7, 1, 77, 14, 99, 23, 56]);
// ===============================

//14
// function kichik(arr) {
//   let res = [];

//   for (let i of arr) {
//     res.push(i.toLowerCase());
//   }

//   console.log(res);
// }
// kichik([3, 7, 1, 77, 14, 99, 23, 56]);
// ===============================

//15
// function teskari(arr) {
//   let res = [];

//   for (let i of arr) {
//     let reversed = "";

//     for (let j of i) {
//       reversed = j + reversed;
//     }

//     res.push(reversed);
//   }
//   console.log(res);
// }
// teskari(["salom", "internet", "shahribonu", "nafisa"]);
// ===============================

//16
// function uzunlik(arr) {
//   let res = [];

//   for (let i of arr) {
//     res.push(i.length);
//   }

//   console.log(res);
// }
// uzunlik([3, 7, 1, 77, 14, 99, 23, 56]);
// ======================================

//17
// function engUzun(arr) {
//   let max = arr[0];

//   for (let i of arr) {
//     if (i.length > max.length) {
//       max = i;
//     }
//   }

//   console.log(max);
// }
// engUzun([3, 7, 1, 77, 14, 99, 23, 56]);
// ======================================

//18
// function engQisqa(arr) {
//   let min = arr[0];

//   for (let i of arr) {
//     if (i.length < min.length) {
//       min = i;
//     }
//   }

//   console.log(min);
// }
// engQisqa([3, 7, 1, 77, 14, 99, 23, 56]);
// ========================================

//19
// function katta5(arr) {
//   let res = [];

//   for (let i of arr) {
//     if (i > 5) res.push(i);
//   }

//   console.log(res);
// }
// katta5([3, 7, 1, 77, 14, 99, 23, 56]);
// ===========================================

//20
// function bolinadi3(arr) {
//   let res = [];

//   for (let i of arr) {
//     if (i % 3 === 0) res.push(i);
//   }

//   console.log(res);
// }
// bolinadi3([3, 7, 1, 77, 14, 99, 23, 56]);
// =============================================

//21
// function takror(arr) {
//   let res = [];

//   for (let i of arr) {
//     if (arr.indexOf(i) !== arr.lastIndexOf(i) && !res.includes(i)) {
//       res.push(i);
//     }
//   }

//   console.log(res);
// }
// takror([3, 7, 1, 77, 14, 99, 23, 56]);
// ===========================================

//22
// function noyob(arr) {
//   let res = [];

//   for (let i of arr) {
//     if (arr.indexOf(i) === arr.lastIndexOf(i)) {
//       res.push(i);
//     }
//   }

//   console.log(res);
// }
// noyob([3, 7, 1, 77, 14, 99, 23, 56]);
// =====================================

//23
// function teskariArr(arr) {
//   let res = [];

//   for (let i of arr) {
//     res.unshift(i);
//   }

//   console.log(res);
// }
// teskariArr([3, 7, 1, 77, 14, 99, 23, 56]);
// ===========================================

//24
// function borA(arr) {
//   let res = [];

//   for (let i of arr) {
//     if (i.includes("a")) {
//       res.push(i);
//     }
//   }

//   console.log(res);
// }
// borA([3, 7, 1, 77, 14, 99, 23, 56]);
// ============================================

//25
// function boshKatta(arr) {
//   let res = [];

//   for (let i of arr) {
//     res.push(i[0].toUpperCase() + i.slice(1));
//   }

//   console.log(res);
// }
// boshKatta([3, 7, 1, 77, 14, 99, 23, 56]);
// ============================================
