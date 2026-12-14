import {useState} from 'react';
import {useMiniSWR} from './useMiniSWR';

function PostViewer({postId}){
  const {data,isLoading,error}=useMiniSWR(`https://jsonplaceholder.typicode.com/posts/${postId}`);
  if(isLoading) return <h1>Loading...</h1>
  if(error) return <h1>Error: {error.message}</h1>
  if(!data) return <h1>No data</h1>
  return(
    <div>
      <h1>{data.title}</h1>
      <p>{data.body}</p>
    </div>
  );
}
export default function App(){
  const [postId,setPostId]=useState(1);
  return(
    <div>
      <button onClick={()=>setPostId(1)}>Post1</button>
      <button onClick={()=>setPostId(2)}>Post2</button>
      <PostViewer postId={postId}/>
    </div>
  )
}//hook1
//hook 2 
