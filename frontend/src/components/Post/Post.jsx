import profilePic from "../../assets/profile_picture.jpg";

function Post({post}){

    return (
        <div key={ post["id"] } className="blog-container">
            <div className="left-blog-content">
                <p className="titles-label">{ post["title"] } </p>
                <p>{ post["content"] }</p>
                <small>{ post["dateSubmitted"] }</small>
            </div>
            <div className="right-blog-content">
                <img alt="profile picture" src={ profilePic } width="100" className="profile-picture-blog"></img>
            </div>
        </div>
    );
}

export default Post;

