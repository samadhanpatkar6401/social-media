import { useContext, useEffect } from "react";
import { PostList as PostListData} from "../store/Post-List-Store.jsx";
import Post from "./Post";
import WelcomeMessage from "./WelcomeMessage.jsx";
import { useState } from "react";
import LoadingSpinner from "./LoadingSpinner.jsx";
const Postlist = () => {
  const {postList,addInitialPost}=useContext(PostListData);
  //const [dataFetched,setDataFetched]=useState(false);
  const[fetching,setFetching]=useState(false);
  /*if(!dataFetched){
    fetch("https://dummyjson.com/posts")
    .then(res=>res.json()) 
    .then(data => {
      addInitialPost(data.posts);}
    );
    setDataFetched(true);}*/
    useEffect(()=>{
      setFetching(true);
      const controller = new AbortController();
      const signal = controller.signal;
      fetch("https://dummyjson.com/posts")
      .then(res=>res.json())
      .then(data => {
        addInitialPost(data.posts);
        setFetching(false);
      });
      return () => {
        console.log("cleanup useeffect");
        controller.abort();
      };
    },[]);
  const onPostClick=()=>{
    
    };
  return (
    <>
    {fetching && <LoadingSpinner/>}
    {!fetching && postList.length===0 && <h1><WelcomeMessage onButtonClick={onPostClick}/></h1>}
    {!fetching && postList.map((post, index) => (
  <Post key={index} post={post} />
))}

  </>
  );
};
export default Postlist; 