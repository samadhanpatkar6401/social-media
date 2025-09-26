import { createContext } from "react";
import { useReducer } from "react";
export const PostList =createContext ({
    postList:[],
    addPost: ()=>{},
    deletePost: ()=>{},
});

const postListReducer = (currPostList,action) => {
    let newPostList=currPostList;
    if(action.type==="DELETE"){
        newPostList=currPostList.filter((post)=>post.id !== action.payload.postId);
        return newPostList;
    }
    else if(action.type==="ADD"){
        newPostList=[action.payload,...currPostList];
        return newPostList;
    }
};
const PostListProvider = ({children}) => {
    const [postList,dispatchPostList] =useReducer(postListReducer,DEFAULT_POST_LIST);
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
    const deletePost = (postId) => {
        dispatchPostList({type:"DELETE",payload:{postId}});
    };
    return <PostList.Provider value={{postList,addPost,deletePost}}>
        {children}
    </PostList.Provider>
}
const DEFAULT_POST_LIST = [
    {
       id:"p1",
       title:"My first post",
       body:"This is the body of my first post",
       reactions: 2,
       userId:9,
       tags :["study","programming","react"],
    },
    {
        id:"p2",
        title:"My second post",
        body:"This is the body of my second post",
        reactions: 3,
        userId:13,
        tags :["Learning","programming","react"],
    }
]   
export default PostListProvider;