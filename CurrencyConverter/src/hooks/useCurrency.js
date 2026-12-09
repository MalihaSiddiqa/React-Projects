import axios from "axios"
import { useState, useEffect } from "react"

async function fetchApi(api) {
    try {
        return await axios.get(api)
    } catch (error) {
        console.error('error fetching api: ', error)
    }
}


const useCurrency = (fromCurrency = 'usd') => {
    const API = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurrency}.json`
    const [response, setResponse] = useState({})

    useEffect( () => {
        fetchApi(API)
            .then(res => {
                setResponse(res.data[fromCurrency])
                // console.log(res.data[fromCurrency])
            })
            .catch(err => {
                console.log(err)
            })
    }, [fromCurrency])

    return response
}

export default useCurrency