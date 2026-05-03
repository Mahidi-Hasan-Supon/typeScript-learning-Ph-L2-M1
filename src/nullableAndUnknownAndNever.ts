// nullable types

const getUser = (input:string | null)=>{
    if(input){
        console.log(`From db: ${input}`);
    }else{
        console.log('from db: all user');
    }
}
// getUser(null)
getUser('supon')

// unknown types

const productDiscountCalculator = (input : unknown
)=>{
  if(typeof input === 'number'){
  const discountPrice = input *0.5;
  console.log(discountPrice);
  }else if(
    typeof input === 'string'
  ){
    const [discountPrice] = input.split(" ")
    console.log(discountPrice);
  }else{
    console.log('null');
  }
}
productDiscountCalculator(100)
productDiscountCalculator('100 tk')
productDiscountCalculator(null)

// void type
// pari na