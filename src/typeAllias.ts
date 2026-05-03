
type user = {
    id:number,
    name:{
        firstName:string,
        middleName:string,
        lastName:string
    },
    mobile:string,
    gender:string,
    location:{
        division:string,
        city:string
    }
} 




const user1 : user= {
  id:12,
  name:{
    firstName:'mehedi',
    middleName:'hasan',
    lastName:'supon'
  },
  mobile:'0155',
  gender:'male',
  location:{
    division:'dahaka',
    city:'narsingdi'
  }
}
const user2 : user = {
  id:10,
  name:{
    firstName:'keda',
    middleName:'re',
    lastName:'keda'
  },
  mobile:'0188',
  gender:'female',
  location:{
    division:'Mymonsingh',
    city:'mymonsingh'
  }
}

type IsAdmin = boolean
const isAdmin :IsAdmin = true

type isString = string
const name : isString = 'asdf'

// function allias

type AddFunc = (num1 : number , num2 : number)=> number
const funcAllias : AddFunc= (num1 , num2) =>num1 + num2





