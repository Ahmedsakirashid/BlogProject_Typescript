

    const trends = [
        {
            title: "Be the person You are on vacation",
            author: "Maren Torff",
        },
        {
            title: "Hate NTFs? I have some bad news...",
            author: "Zain Levin",
        },
        {
            title: "The Real impact of Dark UX patterns",
            author:"Lindsey CUrtis"
        }
    ]


const TrendsList = () => {
  return (
    <div>
        <div className="bg-white p-4 rounded-lg  shadow mt-8 ">
            <h3 className="font-semibold text-lg mb-4 ">Today's Top Trends</h3>
            <ul className="space-y-4">
                {
                    trends.map((trend ,index)=>(
                        <li key={index} className="flex flex-col">
                            <span className="font-medium ">{trend.title}</span>
                            <span className="text-sm text-gray-500">By: {trend.author}</span>
                        </li>
                    ))
                }
            </ul>
        </div>
    </div>
  )
}

export default TrendsList