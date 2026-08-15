The basic things i must know after the module end. 

1. basic data type declared example {name: String, age: Number, isPassed: Boolean }
2. Array example numbers: numer[] = numbers[1 ,3,4,5,6,6,7]
3. Function example function sumation(num1: number,num2: number):number{ return num1+num2}
4. Object example const student:{name: String, age: Number, isPassed: Boolean } = {
    name : 'Afrid',
    age: 22,
    isPassed: true,
}
5. Special example function calculateTax(amount: number | string , taxRate : number): number{

    if(amount === "string"){
        amount = parseFloat(amount)
    }

    return amount * taxRate;
}
