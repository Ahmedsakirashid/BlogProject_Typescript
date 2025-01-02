import { FaUserCircle } from "react-icons/fa"


        interface UserCardProps {
            index: number,
            person: string,
        }


const UserCard = ({index, person}: UserCardProps) => {
  return (
    <div className="flex items-center justify-between">
        
        <section className="flex items-center">
            <FaUserCircle className="text-3xl mr-3 text-gray-500" />
            <span className="">{person.name}</span>
        </section>


        <button className="">{person.following ? "Following" : "Follow"}</button>

        

        
    </div>
  )
}

export default UserCard