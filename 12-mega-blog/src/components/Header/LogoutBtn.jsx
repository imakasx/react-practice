import React from "react"
import {useDispatch} from "react-redux"
import authService from "../../appwrite/config"
import {logout} from "../../store/authSlice"
function LogoutBtn(){
    const dispatch = useDispatch()
    const logoutHandler = ()=>{
        authService.logout().then(()=>{
            dispatch(logout())
        })
    }
    return(
        <button className="inline-bock px-5 py-2 duration-100 hover:bg-blue-200 rounded-full"
        onClick={logoutHandler}>
            Logout
        </button>
    )
}

export default LogoutBtn