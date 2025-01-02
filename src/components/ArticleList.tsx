import React from "react";
import { useBlog } from "../shared/BlogContext"
import { Blog } from "../Types";
import ArticleCard from "./ArticleCard";


        interface ArticleListProps {
            onEdit: (blog: Blog)=> void;

        }


const ArticleList: React.FC<ArticleListProps> =({onEdit}) => {
    const {blogs, deleteBlog,  } =  useBlog();

  return (
    <div>
        <div className="ml-[5rem]">
            {
                blogs.map((blog)=>(
                    <ArticleCard key={blog.id} article={blog} onDelete={()=> deleteBlog(blog.id)} onEdit={()=> onEdit(blog)} />
                ))
            }
            </div> 
    </div>
  )
}

export default ArticleList




