// Use here as Test(as a local variable) and the file realtive path is ./component/Test.jsx
import Test from "./components/Post/Test.jsx"; 
import { useEffect, useState } from "react";
import Footer from "./components/Footer/Footer.jsx"

function App() {

    const [response, setResponse] = useState("");
    const [posts, setPosts] = useState("");

    useEffect(() => {
      async function getPosts(){
          const localResponse = await fetch("/api/blog"); // Both fetch and json are Promises, so use await separately on both
          const json = await localResponse.json();
          setResponse(json);
          setPosts(json)
          console.log(json)
      }

      getPosts();
    }, []); // Empty dependency array means run once on every start

    return (
      <div>
        <Test posts={ posts } name="Peter"/>
        <Footer />
      </div>
    );
}

export default App;