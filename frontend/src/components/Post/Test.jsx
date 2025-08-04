import { useState } from "react";
import Post from "./Post.jsx";

function Test({ posts, name="guest" }){ // Default value = guest

    let content;
    const [contentState, setContentState] = useState("Test to change content"); // You set the current state and to which state you want to change
    function changeState(){
        setContentState("You have changed the content");
    }


    const now = new Date();
    function pad(n) {
        return n.toString().padStart(2, '0');
    }
    const localTime = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ` +
                      `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;


    // Render with map, it is basically an enhanced for loop which returns an array
    if(Array.isArray(posts) && posts.length > 0){
        // Use arrow function in style : () => () - implicit return
        content = posts.map((post) => (
            <Post key={ post.id } post={ post }/>
        ));
    }else{
        content = "There are no posts available"
    }

    return (
        <div style={{ margin: "25px 80px", fontFamily: "Bahnschrift"}}>
            <h1 style={{fontSize: '35px'}}>Hello { name }, the current date and time is : {localTime}</h1>
            <p>{contentState}</p>
            <button onClick={ changeState }>Change content</button>
            <br/>
            <hr/>
            <h2>Posts</h2>
            { content }
        </div>
    );
}

export default Test;