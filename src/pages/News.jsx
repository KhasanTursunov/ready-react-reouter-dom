import React from 'react'
import { useNavigate } from 'react-router-dom';

const News = () => {
  const navigate = useNavigate()

  function handleClick (id) {
    navigate(`/news/${id}`)
  }

  return (
      <main className="h-[600px] bg-indigo-200 p-4">
        <div onClick={() => handleClick(1)}>
          <h3>News 1</h3>
          <p>Lorem ipsum dolor sit amet.</p>
        </div>
        <div onClick={() => handleClick(2)}>
          <h3>News 2</h3>
          <p>Lorem ipsum dolor sit amet.</p>
        </div>
        <div onClick={() => handleClick(3)}>
          <h3>News 3</h3>
          <p>Lorem ipsum dolor sit amet.</p>
        </div>
        <div onClick={() => handleClick(4)}>
          <h3>News 4</h3>
          <p>Lorem ipsum dolor sit amet.</p>
        </div>
        <div onClick={() => handleClick(5)}>
          <h3>News 5</h3>
          <p>Lorem ipsum dolor sit amet.</p>
        </div>
      </main>
  );
}

export default News