
import { useEffect, useState } from "react"
import { social } from "../data/social"
import DevTreeInput from "../components/DevTreeInput"
import { isValidUrl } from "../types/utils"
import { toast } from "sonner"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateProfile } from "../api/DevTreeAPI"
import type { socialNewwork, User } from "../types"

export default function LinkTreeView() {
  const [DevTreeLinks, setDevTreeLinks] = useState(social)
  const queryClient = useQueryClient()
 const user : User = queryClient.getQueryData(['user'])!
 

const {mutate} = useMutation({
  mutationFn: updateProfile,
  onError: (error) => {
     toast.error(error.message)
  },
  onSuccess:() =>{
     toast.success('actualizado correctamente')
  }
})


useEffect(() => {
  const updateData = DevTreeLinks.map(item => {
    const userlink = JSON.parse(user.links).find((link: socialNewwork) => link.name === item.name)
    if (userlink) {
      return{ ...item, url: userlink.url, enabled:userlink.enabled}
    }
    return item
  })
  setDevTreeLinks(updateData)
},[])


  const handleUrlChange = (e : React.ChangeEvent<HTMLInputElement>) => {
    const updatedLinks = DevTreeLinks.map(link => link.name ===  e.target.name ? {...link,url: e.target.value} : link)
    setDevTreeLinks(updatedLinks)
  }

  const links: socialNewwork[]= JSON.parse(user.links)

  const handleEneableLink = (socialNetword: string) => {
    const updatedLinks = DevTreeLinks.map(link => {
     if( link.name ===  socialNetword ){
      if(isValidUrl(link.url)){
          return {...link, enabled: !link.enabled}
      }
       else{
        toast.error("URL no valida")
       }
     }
     return link
    })
    setDevTreeLinks(updatedLinks)
     
    let updatedItems: socialNewwork[] =[]
    const selectedSocialNetwork = updatedLinks.find(link => link.name === socialNetword)
    if (selectedSocialNetwork?.enabled) {
      const id = links.filter(link => link.id).length + 1
      if (links.some(link => link.name === socialNetword)) {
        updatedItems = links.map(link => {
          if (link.name === socialNetword) {
            return{
              ...link,
              enabled:true,
              id: id
            }
          }else{
            return link
          }
        })
      }else{
            const newItem ={
            ...selectedSocialNetwork,
            id: id
              } 
         updatedItems = [...links, newItem]
      }
      
    }
    else{
      const indexToUpdate = links.findIndex(link => link.name === selectedSocialNetwork?.name)
      updatedItems = links.map(link => {
        if (link.name === socialNetword) {
          return{
            ...link,
            id:0,
            enabled: false
          }
        }else if(link.id > indexToUpdate && (indexToUpdate !== 0 && link.id === 1 )){
            return {
              ...link,
              id: link.id - 1
            }
        }
        else{
           return link
        }
      } )
     
    }
    //almacenar en la base de datos
    queryClient.setQueryData(['user'],(prevData : User)=>{
       return{
        ...prevData,
        links: JSON.stringify(updatedItems)
       }
    })
  }



  return (
    <div className="space-y-5">
         {DevTreeLinks.map(item =>(
           <DevTreeInput
           key={item.name}
           item={item}
           handleUrlChange={handleUrlChange}
           handleEneableLink={handleEneableLink}
           />
         ))}
         <button
         className="bg-cyan-400 p-2 text-lg w-full uppercase text-slate-600 rounded-lg font-bold "
         onClick={()=> mutate(queryClient.getQueryData(['user'])!)}
         >Guardar cambios</button>
    </div>
  )
}
