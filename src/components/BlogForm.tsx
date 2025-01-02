import { useEffect, useState } from "react"
import { useBlog } from "../shared/BlogContext"
import { Blog } from "../Types";


        interface BlogFormProps {
            existingBlog?: Blog;
            onclose: () => void;
        }


const BlogForm: React.FC <BlogFormProps> = ({existingBlog, onclose}) => {

    const {addBlog, updateBlog} = useBlog();
    const [title, setTitle] = useState(existingBlog?.description || '');
    const [description,setDescription] = useState(existingBlog?.description || '');


    const [image, setImag] = useState(existingBlog?.image || '');
    const [time, setTime] = useState(existingBlog?.time || "");

    useEffect(()=>{
        if(existingBlog){
            setTime(existingBlog.time)
            setDescription(existingBlog.description)
            setImag(existingBlog.image)
            setTime(existingBlog.time)
        }
    }, [existingBlog])

    const handleSubmit = () =>{
        const blog: Blog = {
            id: existingBlog ? existingBlog.id : Date.now(),
            title, description, image, time
        }
        if(existingBlog){
            updateBlog(blog)
        }
        else{
            addBlog(blog);
        }
        onclose();
    }

  return (
    <div>
        <div className="bg-white p-6 rounded-lg w-[30rem] mx-auto">
            <h3 className="font-semibold text-xl mb-2 text-gray-800">
                {existingBlog ? "Edit" : "Add Blog"}
            </h3>

            <div className="space-y-4">
                <input type="text" placeholder="Title" value={title} onChange={(e)=> setTitle(e.target.value)} className="py-2 px-4 block border
                 border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black" />

                 <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} className="block w-full px-4 py-2
                  border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black resize-none h-32 "/>

                
                <input type="text" placeholder="Image URL" value={image} onChange={e => setImag(e.target.value)} className="block w-full py-2 px-4 border border-gray-300 rounded-lg 
                shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700" />

                <input type="date" placeholder="Time" value={time} onChange={e => setTime(e.target.value)} className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-lg
                focus:outline-none focus:ring-2 focus:ring-black" />

            </div>

            <section className="flex justify-center mt-6 space-x-4 ">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold shadow-sm
                hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-black" onClick={handleSubmit}>{existingBlog ? "Update" : "ADD"}</button>

                <button onClick={onclose}  className="bg-gray-700 text-white px-6 py-2 rounded-lg font-semibold shadow-sm
                hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-black" >Cancel</button>
            </section>
        </div>
    </div>
  )
}

export default BlogForm