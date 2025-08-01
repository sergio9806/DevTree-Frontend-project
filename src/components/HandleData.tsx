import type { socialNewwork, UserHandle } from "../types"

type HandleDataProps = {
  data: UserHandle
}
export default function HandleData({data} : HandleDataProps) {
   const links: socialNewwork[]=  JSON.parse(data.links).filter((link: socialNewwork) => link.enabled)
  return (
    <div className="space-y-6 text-white">
        <p className="text-5xl text-center font-black">{data.handle}</p>
        {data.image && <img src={data.image} className="max-w-[250px] mx-auto"/>}
        
        <p className="text-lg text-center font-bold">{data.description}</p>
        <div className="mt-20 flex flex-col gap-6">
            {links.length ? links.map((link) => (
                <a 
                key={link.name}
                className="bg-white px-5 py-2 flex items-center gap-5 rounded-lg"
                href={link.url}
                target="_blank"
                rel="noreferrer noopener"
                >
                  <img src={`/social/icon_${link.name}.svg`} alt="icono red social" className="w-12"/>
                  <p className="text-black capitalize font-bold text-lg">
                    visita mi: {link.name}
                  </p>
                  
                </a>
            )) : <p>no hay enlaces</p> }
        </div>
    </div>
  )
}
