const customers = [
  {name:"Jonas", devices:[{type:"telefonas",status:"sutaisyta",price:80,hours:2},{type:"kompiuteris",status:"taisoma",price:0,hours:3}]},
  {name:"Agne", devices:[{type:"plansete",status:"nepataisoma",price:0,hours:1},{type:"telefonas",status:"sutaisyta",price:60,hours:2},{type:"laikrodis",status:"laukiama",price:0,hours:0}]},
  {name:"Mantas", devices:[{type:"kompiuteris",status:"sutaisyta",price:120,hours:4}]}
];

let sutaisytaCount = 0;
for(let i=0;i<customers.length;i++){
  for(let j=0;j<customers[i].devices.length;j++){
    if(customers[i].devices[j].status==="sutaisyta"){
      sutaisytaCount++;
    }
  }
}
console.log("Sutaisytu irenginiu:", sutaisytaCount);

let totalIncome = 0;
for(let i=0;i<customers.length;i++){
  for(let j=0;j<customers[i].devices.length;j++){
    if(customers[i].devices[j].status==="sutaisyta"){
      totalIncome += customers[i].devices[j].price;
    }
  }
}
console.log("Bendros pajamos:", totalIncome, "€");

let totalHours = 0;
for(let i=0;i<customers.length;i++){
  for(let j=0;j<customers[i].devices.length;j++){
    if(customers[i].devices[j].status==="sutaisyta"){
      totalHours += customers[i].devices[j].hours;
    }
  }
}
let avgHours = sutaisytaCount>0 ? (totalHours/sutaisytaCount).toFixed(2) : 0;
console.log("Vidutinis taisymo laikas:", avgHours, "val.");

for(let i=0;i<customers.length;i++){
  let count = 0;
  for(let j=0;customers[i].devices[j]!=undefined;j++){
    count++;
  }
  console.log(customers[i].name, "turi", count, "irenginius");
}

let lauk = 0, tais = 0, sut = 0, nepa = 0;
for(let i=0;i<customers.length;i++){
  for(let j=0;j<customers[i].devices.length;j++){
    let status = customers[i].devices[j].status;
    if(status==="laukiama") lauk++;
    else if(status==="taisoma") tais++;
    else if(status==="sutaisyta") sut++;
    else if(status==="nepataisoma") nepa++;
  }
}
console.log("Laukiama:", lauk,"Taisoma:", tais,"Sutaisyta:", sut,"Nepataisoma:", nepa);
