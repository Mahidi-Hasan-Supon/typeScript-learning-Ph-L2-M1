// ? ternary : disition making 
// ?? nullish coalescing operator //null & undifiend hole hoy
// ?.optional chaining


const biyerJonnoEligible = (age:number)=>{
//   if(age >=21){
//     console.log('your ar eligible');
//   }else{
//     console.log('not eligible');
//   }
const result = (age>=21) ? 'eligiable' : 'not eligiable'

console.log(result);
}
biyerJonnoEligible(21)
// biyerJonnoEligible(20)

// const theme = null
// const theme = undefined
const theme = ''
const lightTheme = theme ?? 'light theme'

console.log(lightTheme);


// ternary 

const ternaryCheck = ''
const resultWithTernary = ternaryCheck ?ternaryCheck : 'you are eligient' 
const resultWithNallish = ternaryCheck ?? 'you are eligient'


console.log( {resultWithTernary}, {resultWithNallish});

// optional cheaning

const  user : {
    address:{
        city:string,
        town:string,
        postalCode?:string
    },
} = {
    address:{
        city:'dhaka',
        town:'dhakaCity'
    }
}
 
const postalCode = user?.address?.postalCode

console.log(postalCode);



