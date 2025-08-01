import { Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getUser } from "../api/DevTreeAPI";
import DevTree from "../components/DevTree";
export default function AppLayout() {
 
    const { data, isLoading, isError } = useQuery({
        queryFn: getUser,
        queryKey:['user'],
        retry: 1,
        refetchOnWindowFocus: false
    })

   //agregar spinner
   if(isLoading) return "cargando..."
   //restringir acceso
   if (isError) return <Navigate to={'/auth/login'}/>
   
   console.log(data)

   if(data) return <DevTree data={data}/>
}