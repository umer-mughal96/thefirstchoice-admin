import Swal from "sweetalert2"


export const SuccessNoty = (msg)=>{
console.log("🚀 ~ file: notifications.js ~ line 5 ~ SuccessNoty ~ msg", msg)
    return (
        Swal.fire({  
            icon: 'success',
            title: msg.loginUser ? `Hello${" "}${msg?.loginUser?.username}`: msg.msg,  
            text: msg ? msg : msg.loginUser ? "Your are Successfully LoggedIn" : 'Your are Successfully Registered',
          })
    )
}

export const ErrorNoty = (msg)=>{
console.log("🚀 ~ file: notifications.js ~ line 16 ~ ErrorNoty ~ msg", msg)
    return(
        Swal.fire({  
            icon: 'error',  
            title: 'Oops...',  
            text: msg,   
          })
    )
}
