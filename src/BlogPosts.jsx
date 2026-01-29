// App.js
import PostCard from "./PostCard.jsx";
import postData from "./postsData.js";
import "./App.css";

export default function BlogPosts() {
  return (
    <div>
      <h2 className="blogBody">Blog Posts </h2>
      {postData.map((post, id) => (

        <PostCard key={id} {...post} />))}
    </div>
  );
}
