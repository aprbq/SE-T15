import { useEffect, useState } from "react";
import { NewOrder } from "../../components/order/create/NewOrder"
//import Loading from "../../components/Loading";
import loadinggif from "../../../src/assets/loading.gif"

const NewOrderMain = () =>  {

    const [ loading, setLoading ] = useState(false);

    useEffect(() => {
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
        }, 500)

    }, [])
    return (
        <>
            {
                loading ? 
                <div className="loading-overlay">
                    <img src={loadinggif} alt="Loading..." />
                </div>
                : <NewOrder />
            }
        </>
    )
}

export default NewOrderMain;