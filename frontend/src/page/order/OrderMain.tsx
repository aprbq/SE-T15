import { useEffect, useState } from "react";
import { OrderList } from "../../components/OrderList";
//import Loading from "../../components/Loading";
const OrderMain = () =>  {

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
                    <img src={"../../../src/assets/loading.gif"} alt="Loading..." />
                </div>
                : <OrderList />
            }
        </>
        
    )
}

export default OrderMain;