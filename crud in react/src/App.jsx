import React from 'react'

import { useState, useEffect } from 'react'
import axios from "axios";
import Navbar from './components/Navbar';

const App = () => {

  const [posts, setPosts] = useState([]);
  const [newPosts, setNewPosts] = useState({ title: "", content: "" });
  const [updating, setUpdateing] = useState(false);
  const [currentPostID, setCurrentPostID] = useState(null);

  // GET The Data
  useEffect(() => {
    axios.get("http://localhost:3000/posts")
      .then((res) => {
        setPosts(res.data);
      })
      .catch((error) => {
        console.log(error)
      })
  }, [])

  // POST The Data
  const addPost = () => {
    axios.post("http://localhost:3000/posts", newPosts)
      .then((res) => {
        setPosts([...posts, res.data])
        setNewPosts({ title: "", content: "" })
      })
      .catch((error) => {
        console.log("SomeThing Went Wrong")
      })
  }

  // PUT The data
  const updatePost = () => {
    axios.put(`http://localhost:3000/posts/${currentPostID}`, newPosts)
      .then((res) => { 
        setPosts(posts.map((post) => (post.id === currentPostID ? res.data : post)));
         setNewPosts({ title: "", content: "" });
         setUpdateing(false);
         setCurrentPostID(null);
      })
      .catch((error) => { console.log("Something went wrong") })
  }

  // DELETE The Data
  const deletePost = (id) => {
    axios.delete(`http://localhost:3000/posts/${id}`)
      .then(() => {
        setPosts(posts.filter((post) => (post.id !== id)))
      })
      .catch((error) => {
        console.log("SomeThing went wrong")
      })
  }

  const handleSubmit = () => {
    if (updating) {
      updatePost()
    } else {
      addPost()
    }

  }

  // Fill the input when the update btn click for PUT (Edit)
  const handleEdit = (post) => {
    setNewPosts({ title: post.title, content: post.content });
    setUpdateing(true);
    setCurrentPostID(post.id);
  }

  return (
    <>


      <Navbar />
      <div className='container my-5'>

        <div className='mb-5'>
          <input type="text" className='form-control mb-3' placeholder='Tittle' value={newPosts.title} onChange={(e) => {
            setNewPosts({ ...newPosts, title: e.target.value })
          }} />
          <input type="text" className='form-control mb-3' placeholder='Content' value={newPosts.content} onChange={(e) => {
            setNewPosts({ ...newPosts, content: e.target.value })
          }} />
          <button className='btn btn-success' onClick={handleSubmit}>
            {updating ? "Update Post" : "Add Post"}
          </button>
        </div>

        <ul className='list-group mb-4'>
          {posts.map((post) => (
            <li key={post.id} className='list-group-item mb-4'>
              <h2>{post.title}</h2>
              <p>{post.content}</p>
              <div className='d-flex gap-3'>
                <button className='btn btn-warning' onClick={() => { handleEdit(post) }}>
                  Update
                </button>
                <button className='btn btn-danger' onClick={() => { deletePost(post.id) }}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>


    </>
  )
}

export default App