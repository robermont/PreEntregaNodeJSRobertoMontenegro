const url = "https://fakestoreapi.com";

const capturoArgs = process.argv.slice(2)

const argumentos_validos = ["GET", "POST", "PUT", "DELETE"]

async function gestionComandos(arg = []) {
    
    if (!argumentos_validos.includes(arg[0].toUpperCase())){
        console.log("Comando erróneo.")
        return
    }
    
    switch(arg[0].toUpperCase()){
        case "GET":
           //npm run start GET products
           if (!arg[1].includes("/") && arg[1] == "products"){
                try{
                    const response = await fetch(`${url}/products`, {
                        method: "GET"
                    })
                    if (response.status !== 200){
                        throw new Error("Falló la solicitud.")
                        break
                    }
                    const data = await response.json()
                    data.forEach(element => {
                        console.log(element)
                    });
                    break;
                    
                }catch(error){
                    console.log(error)
                    break
                }
            } else if (arg[1].includes("products") && arg[1].includes("/")){
                let argAseparar = arg[1].split("/") // separo arg[1] por la / posicion 0: products 1: id
                try{
                    const id = parseInt(argAseparar[1]) // me quedo con el ID
                    const reponse = await fetch(`${url}/products/${id}`,{
                        method: "GET"
                    })
                    if (reponse.status != 200){
                        throw new Error ("Falló la solicitud.")
                        break;
                    }
                    const data = await reponse.json()
                    console.log(data)
                    break;
                }catch(error){
                    console.log(error)
                    break;
                }
            }else{
                console.log("Comando erróneo.")
                break;
            }
        case "POST":
            if(arg.length == 5 && arg[1] == "products"){
                const [ , , nombre, precio, categoria] = arg
                const response = await fetch(`${url}/products`,{
                    method : "POST",
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(
                        {
                            nombre, 
                            precio,
                            categoria
                        }
                    )
                })
                if(!response.ok){
                    throw new Error("Falló la solicitud")
                }
                const data = await response.json()
                console.log(data)
                break
            }else{
                console.log("Solicitud incompleta")
                break
            }
        case "DELETE":
            if(arg[1].includes("/") && arg[1].includes("products")){
                let argAseparar = arg[1].split("/")
                try{
                    const id = parseInt(argAseparar[1])
                    const reponse = await fetch(`${url}/products/${id}`,{
                        method: "DELETE"
                    })
                    if (!reponse.ok){
                        throw new Error ("Falló la solicitud")
                        break;
                    }
                    const data = await reponse.json()
                    console.log(data)
                    break;
                }catch(error){
                    console.log(error)
                    break;
                }
            }else{
                console.log("Solicitud incorrecta")
            }
    }
}

gestionComandos(capturoArgs)





