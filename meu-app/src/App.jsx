import { useEffect, useState } from "react";

function App() {

    const [ endereco, setEndereco] = useState( [] );
    const [ loading, setLoading ] = useState( true ) ;
    const [ error, setError ] = useSate("");

    useEffect( () => {
        fetch("https://viacep.com.br/ws/90400480/json/")
            .then( (response) => {
                if( !response.ok){
                    throw new Error("Erro ao Consultar o CEP")
                }
                return response.json()

            })
            .then( (dados) =>{
                setEndereco(dados)
            })
            .catch( (err)=>{
                setError(err.message);
            })
            .finally( () =>{
                setLoading( false );
            })

    }, [] );

    return (
        <div>
            <h1>Endereço do CEP 94480400</h1>
            {endereco.length == 0 ? ( <p>Nenhum Endereço Encontrado</p>): (
                <div>
                    { endereco.map( )}
                    <p>Logradouro: {endereco.logradouro}</p>
                    <p>Bairro: {endereco.bairro}</p>
                </div>
            )}
        </div>
    )
}

export default App;