import "./Post.css"

function Post({ post }){
    return (
        <div class="blog-container">
            <h3>{ post.title } </h3>
            <p>{ post.content }</p>
            <small>{ post.dateSubmitted }</small>
        </div>
    );
}

export default Post;