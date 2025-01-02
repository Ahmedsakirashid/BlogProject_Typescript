import UserCard from "./UserCard";


        const peopleTofollow = [
            {name: "Alena Gouse", following: false},
            {name: "Ruben Bator ", following: true},
            {name: "Aspen Stanton", following: false},
            {name: "Madelyn Geogre", following: false},
        ];



const PeopleToFollow = () => {


  return (
    
    <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="font-semibold text-lg mb-4 ">People To Follow</h3>

        {peopleTofollow.map((person,index)=>(
            <UserCard key={index} person={person}/>
        ))}

    </div>
  )
}

export default PeopleToFollow