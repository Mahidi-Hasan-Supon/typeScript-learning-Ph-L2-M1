// union  |

type userRole = 'admin' | 'user'

const getDashboard = (role: userRole)=>{
    if(role == 'admin'){
        return 'Admin Dashboard'
    }
    else if(role === 'user'){
        return 'User Dashboard'

    }else{
        return 'Guest dashboard'
    }
}
getDashboard('user') 

//intersection  &

  type Employee = {
    id:string ,
    phonNo:string,
    name:string,
  }

  type Manager = {
    home:string,
    teamSize:string,
  }

type EmployeeManager = Employee & Manager 

const highLevel : EmployeeManager = {
    phonNo:'1252',
    id:'12',
    name:'supon',
    home:'dhaka',
    teamSize:'1025'

}


