import "./Posts.css";
import Post from "./Post.jsx"

function Posts({ posts }){
    
    return (
        // With ternary operator, this returns an array of <Post post={ post } /> components, each is wrapped automatically
        // inside a fragment parent <></> and the fragment is returned with elements
        Array.isArray(posts) && posts.length > 0 ? posts.map((post) => (<Post post={ post } key={ post.id } />)) :
                                                   "There are no posts available"
    );
}

export default Posts;