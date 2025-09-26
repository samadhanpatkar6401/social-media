

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Sidebar from "./components/Sidebar.jsx";
import './App.css';
import CreatePost from "./components/CreatePost.jsx";
import Postlist from "./components/Postlist.jsx";
import { useState } from "react";
import PostListProvider from "./store/Post-List-Store.jsx";
function App() {
  const [selectedTab,setSelectedTab]= useState("Home");
  return (
    <PostListProvider>
    <div className="app-container">
      <Sidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab}/>
      <div className="content">
        <Header />
        {selectedTab === "Home" ? (<Postlist />):(<CreatePost />)}
        <Footer /> 
      </div>
    </div>
    </PostListProvider>
  );
}

export default App;