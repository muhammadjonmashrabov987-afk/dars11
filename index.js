// 1

// function salomBer(ism) {
//     console.log("Salom " + ism);
// }
// salomBer("Ali");  



// 2
// function sogliqniTekshir(yosh, vazn) {
//     if (yosh > 18 && vazn > 100) {
//         return "Yomon (Vazn ortiqcha)";
//     } else if (vazn < 40) {
//         return "O'rtacha (Vazn kam)";
//     } else {
//         return "Yaxshi va sog'lom";
//     }
// }

// let natija = sogliqniTekshir(25, 75);
// console.log("Sizning holatingiz: " + natija);


// 3

// const bankHisobi = {
//     egasi: "Jasur",
//     balans: 0,

//     deposit: function(summa) {
//         this.balans += summa;
//         console.log(summa + " so'm qo'shildi.");
//     },
//     yechibOlish: function(summa) {
//         if (summa <= this.balans) {
//             this.balans -= summa;
//             console.log(summa + " so'm yechildi.");
//         } else {
//             console.log("Mablag' yetarli emas!");
//         }
//     },

//     hisobniKurish: function() {
//         console.log(this.egasi + "ning balansi: " + this.balans + " so'm");
//     }
// };
// bankHisobi.deposit(50000);
// bankHisobi.yechibOlish(20000);
// bankHisobi.hisobniKurish();



// 4

// function Animal(name, age) {
//     this.name = name;
//     this.age = age;
// }

// const animal1 = new Animal("Tiger", 5);
// const animal2 = new Animal("Lion", 3);

// console.log(animal1); 



