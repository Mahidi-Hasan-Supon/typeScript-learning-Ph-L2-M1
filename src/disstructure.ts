//object destructuring 
//array destructuring

const user = {
    id:12,
    name:{
        firstName:'mehedi',
        middleName:'hasan',
        lastName:'supon',
    },
    gender:'male',
    favouriteColor: 'black'
}
// const myfavouriteColor = user.favouriteColor
// const myLastName = user.name.lastName

// const {favouriteColor : myFavouriteColor} = user;
// const {favouriteColor } = user;
// console.log(myFavouriteColor);
// console.log(favouriteColor);
const {name : {lastName : myLastName}} = user;
// console.log(lastName);
// console.log(myLastName);


// array Destructuring 
const arrDes = ['rohim' , 'korim' , 'rana']

// const [a , myFriend , c] = arrDes 
const [,  , myFriend] = arrDes   //ager 2 ta kali bolo scrip kore coma deya hoise 
console.log(myFriend);
