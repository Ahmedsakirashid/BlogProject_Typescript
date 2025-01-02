import { IoMdAdd } from 'react-icons/io'
import Navigation from './components/Navigation'
import PeopleToFollow from './components/PeopleToFollow'
import TopicsList from './components/TopicsList'
import TrendsList from './components/TrendsList'
import { BlogProvider } from './shared/BlogContext'
import { useState } from 'react'
import { Blog } from './Types'
import Modal from './components/Modal'
import BlogForm from './components/BlogForm'
import ArticleList from './components/ArticleList'

const App = () => {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);


  const openModalForNewBlog = ()=>{
    setEditingBlog(null);
    setIsModalOpen(true)
  }

  const openModalForEdit = (blog: Blog)=>{
    setEditingBlog(blog);
    setIsModalOpen(true);
  }



  return (
    <div>
      <BlogProvider> 

      <Navigation />
      <div className="flex justify-center">

        <section className='mx-auto p-6'>
          <div className="">

            <button onClick={openModalForNewBlog} className='ml-[7rem] bg-black flex justify-center items-center
             text-white px-4 py-2 rounded mb-4 '>Add New Blog <IoMdAdd className='ml-[.5rem]' /> 
             {""}
             </button>

             <ArticleList onEdit={openModalForEdit} />


             {
              isModalOpen && <Modal onclose={()=> setIsModalOpen(false)}>
                <BlogForm existingBlog={editingBlog} onclose={()=> setIsModalOpen(false)}/>
              </Modal>
             }
          </div>
        </section>


        <div className="w-[30%]">
          <PeopleToFollow />
          <TrendsList />
          <TopicsList />

        </div>

      </div>
      
      </BlogProvider>
    </div>
  )
}

export default App