import { use } from "react"
import Price from "./Price"

const Prices = ({pricePromise}) => {
  const pricingData = use(pricePromise)
  return (
    <div className="h-screen flex items-center">
        
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-10/12 mx-auto ">
          {
            pricingData.map((data, index) => <Price key={index} priceData ={data}></Price>)
          }
        </div>
        
    </div>
  )
}

export default Prices