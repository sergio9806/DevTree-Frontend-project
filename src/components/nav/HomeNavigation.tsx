import {Link} from "react-router-dom"
export default function HomeNavigation() {
  return (
    <> 
   <Link
   className="text-white cursor-pointer p-2 uppercase font-black"
   to={"/auth/login"}
   >iniciar sesión</Link>

    <Link
   className="bg-lime-500 text-slate-800 cursor-pointer p-2 uppercase font-black rounded-lg"
   to={"/auth/register"}
   >Registrarme</Link>
    
    </>
  )
}
