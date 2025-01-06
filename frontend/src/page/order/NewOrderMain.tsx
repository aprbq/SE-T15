// import { useEffect, useState } from "react";
// import { NewOrder } from "../../components/NewOrder"
// //import Loading from "../../components/Loading";

// const NewOrderMain = () =>  {

//     const [ loading, setLoading ] = useState(false);

//     useEffect(() => {
//         setLoading(true)
//         setTimeout(() => {
//             setLoading(false)
//         }, 500)

//     }, [])
//     return (
//         <>
//             {
//                 loading ? 
//                 <div className="loading-overlay">
//                     <img src={"../../../src/assets/loading.gif"} alt="Loading..." />
//                 </div>
//                 : <NewOrder />
//             }
//         </>
//     )
// }

// export default NewOrderMain;