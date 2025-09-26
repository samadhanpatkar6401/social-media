import { useContext, useRef} from "react";
import { PostList } from "../store/Post-List-Store.jsx";
const CreatePost = () => {
  const { addPost } = useContext(PostList);
  const userIdElement=useRef();
  const titleElement=useRef();
  const bodyElement=useRef();
  const reactionsElement=useRef();
  const hastagsElement=useRef();
  const handleSubmit=(event)=>{
    event.preventDefault();
    const userId=userIdElement.current.value;
    const title=titleElement.current.value;
    const body=bodyElement.current.value;
    const reactions=reactionsElement.current.value;
    const hastags=hastagsElement.current.value.split(" ");
    userIdElement.current.value="";
    titleElement.current.value="";
    bodyElement.current.value="";
    reactionsElement.current.value="";
    hastagsElement.current.value="";
    addPost(userId,title,body,reactions,hastags);
  }
  return (
    <form className="create-post" onSubmit={handleSubmit}>
    <div className="mb-3">
    <label htmlFor="title" className="form-label">Enter your User Id here</label>
    <input type="text" 
    className="form-control" 
    id="title" 
    placeholder="User ID"
    ref={userIdElement}
    />
  </div>
  <div className="mb-3">
    <label htmlFor="title" className="form-label">Post Title</label>
    <input type="text" 
    className="form-control" 
    id="title" 
    placeholder="how are you feeling today..."
    ref={titleElement}
    />
  </div>
  <div className="mb-3">
    <label htmlFor="body" className="form-label">Post Title</label>
    <textarea 
    type="text"
    rows="4" 
    className="form-control" 
    id="body" 
    placeholder="tell us more about yourself..."
      ref={bodyElement}
    />
  </div>
  <div className="mb-3">
    <label htmlFor="reactions" className="form-label">
      Reactions
    </label>
    <input type="text" 
    className="form-control" 
    id="reactions" 
    placeholder="how many people reacted your post"
    ref={reactionsElement}
    />
  </div>
  <div className="mb-3">
    <label htmlFor="hastag" className="form-label">Enter your hastags for the post here</label>
    <input type="text" 
    className="form-control" 
    id="hastag" 
    placeholder="enter hastags separating by spaces"
    ref={hastagsElement}
    />
  </div>
  <button type="submit" className="btn btn-primary">Post</button>
</form>
  );
  };
  export default CreatePost;