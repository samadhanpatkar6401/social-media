import { createContext } from "react";
import { useReducer } from "react";
export const PostList =createContext ({
    postList:[],
    addPost: ()=>{},
    addInitialPost: ()=>{},
    deletePost: ()=>{},
});

const postListReducer = (currPostList,action) => {
    let newPostList=currPostList;
    if(action.type==="DELETE"){
        newPostList=currPostList.filter((post)=>post.id !== action.payload.postId);
    }
    else if(action.type==="ADD"){
        newPostList=[action.payload,...currPostList];
    }
    else if(action.type==="ADD_INITIAL_POST"){
        newPostList=action.payload.posts;
    }
    return newPostList;
};
const PostListProvider = ({children}) => {
    const [postList,dispatchPostList] =useReducer(postListReducer,[]);
    const addPost = (userId,title,body,reactions,hastags) => { 
        dispatchPostList({type:"ADD",
            payload:{
       id:Date.now(),
       title:title,
       body:body,
       reactions: reactions,
       userId: userId,
       tags :hastags,
    }
        });
    };
    const addInitialPost = (posts) => { 
        dispatchPostList({type:"ADD_INITIAL_POST",
            payload:{
       posts
    }
        });
    };
    const deletePost = (postId) => {
        dispatchPostList({type:"DELETE",payload:{postId}});
    };
    return <PostList.Provider value={{postList,addPost,addInitialPost,deletePost}}>
        {children}
    </PostList.Provider>
}
export default PostListProvider;