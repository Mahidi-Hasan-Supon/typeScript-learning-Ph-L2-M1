//function 
// normal , arrow function 

function normal(num1 :number, num2:number):number{
  return num1 + num2 
}

normal(2 , 2)
// normal(2 , '2') //error asbe type number string not assign

const arrow = (n1 :number , n2 : number) => n1 + n2

arrow(2 , 5)

const porUsers = {
    name:'supon' ,
    balance:0 ,
    addBalance(value:number) : number {
       const totalBalance = this.balance + value
       return totalBalance
    }
}
porUsers.addBalance(10000)


const arr : number[] =  [ 2,5,4,8,]
const squar = arr.map((element : number) : number=>element * element)




