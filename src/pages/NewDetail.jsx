import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'

const NewDetail = () => {

    const { newsId } = useParams();

    // useEffect(() => {
    //     API.get(`/post/${newsId}`).then((res) => {
    //         console.log(res);
    //     })
    // }, [newsId])

  return (
      <main className="h-[600px] bg-indigo-200  p-4">
        <h1>News Detail  {newsId}</h1>
      </main>
  );
}

export default NewDetail