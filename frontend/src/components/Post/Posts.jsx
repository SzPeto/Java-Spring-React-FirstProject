import "./Posts.css";
import profilePic from "../../assets/profile_picture.jpg";

function Post({ posts }){


    /*
    ============================================================================================================================
                                                 Variable declaration
    ============================================================================================================================
    */

    let content;


    /*
    ============================================================================================================================
                                                 Creating the content to render
    ============================================================================================================================
    */

    // Render with map, it is basically an enhanced for loop which returns an array
    if(Array.isArray(posts) && posts.length > 0){
        // Use arrow function in style : () => () - implicit return
        content = posts.map((post) => (
            <div key={ post.id } className="blog-container">
                <div className="left-blog-content">
                    <p className="titles-label">{ post.title } </p>
                    <p>{ post["content"] }</p>
                    <small>{ post["dateSubmitted"] }</small>
                </div>
                <div className="right-blog-content">
                    <img alt="profile picture" src={ profilePic } width="100" className="profile-picture-blog"></img>
                </div>
            </div>
        ));
    }else{
        content = "There are no posts available"
    }

    return (
        <>
            {content}
        </>
    );
}

export default Post;