// spread  & rest operator



const friends = ['karim' , 'rohim' , 'jabbar']

const schoolFriends = ['shovo' , 'ifrat' , 'soikot' , 'sayem' , 'sawon' , 'rakib'] 

const instituteFriends = ['ifrat' , 'seyam' , 'rasedul' , 'sopon']


// friends.push(schoolFriends) //error 
friends.push(...schoolFriends) //right
friends.push(...instituteFriends)
// console.log(friends);

//object spread 

const userInfo = {name:'supon' , mobile:'01556124154'}

const usersInfo = {hobby:'footballer' , favourite:'foootball'}
const totalInfo = {...userInfo , ...usersInfo}
// console.log(totalInfo);


// rest operator 

// const inviteSend = (friend1 : string , friend2 : string , friend3 : string)  => {
//    console.log(`friend invitations send ${friend1}`);
//    console.log(`friend invitations send ${friend2}`);
//    console.log(`friend invitations send ${friend3}`);
// }
// inviteSend('rohim' , 'korim' , 'masod')

const inviteSend = (...friends: string[])  => {
    friends.forEach((friend : string)=>{
        console.log(`friend invitation ${friend}`);
    })
}
inviteSend('rohim' , 'korim' , 'masod' , 'mahidi')









