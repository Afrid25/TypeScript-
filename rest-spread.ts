const device = {
    name : 'apple',
    price: 3000,
    mdoel : '17 pro max',
    color : 'balck',
    type: 'smartphone',
    storage: '128 gb'
}


const {name: deviceNam, ...deviceInfo} = device;

console.log({deviceNam, deviceInfo});

const number1:number[] = [1,2,3,4,5,6];
const number2:number[] = [7,8,9,0]

const allnumber:number[] = [...number1, ...number2];

console.log(allnumber);