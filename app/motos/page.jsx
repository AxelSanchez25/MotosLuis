"use client"
import { supabase } from "@/lib/supabase"
import { useEffect, useState } from "react"

export default function PageMotos(){
const[motos, setMotos] = useState([])

    const fetchMotos = async () => {
        const{ data, error } = await supabase
        .from('motos')
        .select('*')

        if(error){
            console.error(error)

        }else{
            console.log(data)
            setMotos(data)
        }
    }
    useEffect(() => {
        fetchMotos()
    }, [])


    return(
        <div className="flex">
            <h1 className="font-bold text-6xl justify-center items-center text-yellow-400 uppercase m-10">Motos Luis</h1>

            {motos.length === 0 && <p>NO HAY MOTOS</p>}

            <ul>
                {motos.map(moto => (
                    <li key={moto.id}>
                        <strong>{moto.brand}</strong>
                            {moto.model} - {moto.price}€
                            ({moto.year})
                        
                    </li>
                ))}
            </ul>
        </div>
    )
}