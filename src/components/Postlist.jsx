import { useContext } from "react";
import { PostList as PostListData} from "../store/Post-List-Store.jsx";
import Post from "./Post";
const Postlist = () => {
  const {postList}=useContext(PostListData);
  return (
    <>
    {postList.map((post, index) => (
  <Post key={index} post={post} />
))}

  </>
  );
};
export default Postlist; 