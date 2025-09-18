
const Price = ({priceData}) => {
    console.log(priceData)
    const {plan_name, price_monthly, features, button_text, is_popular} = priceData;
  return (
    
    <div className="card w-96 bg-base-100 shadow-md shadow-blue-800 flex-col">
        <div className="card-body">
            {is_popular ? <span className="badge badge-xs badge-warning">Popular</span> : <span className="badge badge-xs badge-primary">Average</span>}

            <div className="flex justify-between">
                <h2 className="text-3xl font-bold">{plan_name}</h2>
                <span className="text-xl">${price_monthly}/mo</span>
            </div>

            <ul className="mt-6 flex-1 flex-col gap-2 text-xs">
                

                {
                    features.map(f => <li>
                    <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    <span>{f}</span>
                </li>)
                }
                
            </ul>
            <div className="mt-6">
                <button className="btn btn-primary btn-block">{button_text}</button>
            </div>
        </div>
    </div>
  )
}

export default Price

// {
//     "id": 1,
//     "plan_name": "Basic",
//     "price_monthly": 4.99,
//     "features": [
//         "Ad-supported streaming",
//         "Standard audio quality",
//         "Listen on one device",
//         "Limited skips"
//     ],
//     "button_text": "Join Now",
//     "is_popular": false
// }