import { useEffect, useState } from "react";
import Posts from "../../components/Post/Posts.jsx";
import Button from "../../components/Button/Button.jsx";

function pad(n) {
        return n.toString().padStart(2, '0');
    }

function Test({ name="guest" }){ // Default value = guest


    /*
    ============================================================================================================================
                                                 Variable declarations
    ============================================================================================================================
    */

    const now = new Date();
    const [contentState, setContentState] = useState("Test to change content"); // You set the current state and to which state you want to change
    const localTime = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ` +
                      `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const [response, setResponse] = useState("");
    const [posts, setPosts] = useState("");
    const posts2 = [
        {
            id: 20,
            title: "Twenty",
            content: "Twentieth content",
            dateSubmitted: localTime
        },
        {
            id: 21,
            title: "Twentyone",
            content: "Twentyfirst content",
            dateSubmitted: localTime
        },
        {
            id: 22,
            title: "Twentytwo",
            content: "Twentysecond content",
            dateSubmitted: localTime
        }
    ]
    

    /*
    ============================================================================================================================
                                                 Functions
    ============================================================================================================================
    */

    function changeState(){
        setContentState("You have changed the content");
    }

    // Getting the posts
    useEffect(() => {
      async function getPosts(){
          const localResponse = await fetch("/api/blog"); // Both fetch and json are Promises, so use await separately on both
          const json = await localResponse.json();
          setResponse(json);
          setPosts(json);
      }

      getPosts();
    }, []); // Empty dependency array means run once on every start

    /*
    ============================================================================================================================
                                                 Rendering
    ============================================================================================================================
    */

    return (
        <div style={{ padding: "25px 80px", fontFamily: "Bahnschrift"}}>
            <h1 style={{fontSize: '35px'}}>Hello { name }, the current date and time is : {localTime}</h1>
            <p>{contentState}</p>
            <Button onClick={ changeState } text="Change content new" />
            <br/>
            <hr/>
            <h2>Posts</h2>
            <Posts posts={ posts }/>
            <Posts posts={ posts2 }/>
        </div>
    );
}

export default Test;