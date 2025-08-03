import { useState } from "react" // Here we are making named import inside curly braces, we can do multiple

function TestCommunication() {

    /* 
    Just for clarification what's going on with destructuring : 
    const stateArray = useState(''); it returns : ['currentValue', functionToUpdateValue]
    const getMessage = stateArray[0];
    const setGetMessage = stateArray[1];
    */

    /* 
        The useState has a state array and if you call multiple times the function, the array increments and stores values
        at different indices. In this case the getMessage reads the array value at given index and setGetMessage sets the
        given value, and the initial valut is set in useState('') parameter, in this case ''
    */
    const [getMessage, setGetMessage] = useState('') // This is destructuring of an array returned by the useState function
    const [postMessage, setPostMessage] = useState('')
    const [response, setResponse] = useState('')
    
    // GET from backend
    async function fetchFromBackend() {
        const response = await fetch('/api/blog')
        const text = await response.text()
        setGetMessage(text)
    }

    // POST to backend
    async function sendToBackend() {
        const response = await fetch('/api/blog', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: postMessage,
        })
        const text = await response.text()
        setResponse(text)
    }

    return (
        <div style={{ padding: '2rem' }}>
        <h1>Spring Boot + React Test</h1>

        <button onClick={fetchFromBackend}>GET from Backend</button>
        <p>Backend says: {getMessage}</p>

        <hr />

        <input
            type="text"
            placeholder="Type something..."
            value={postMessage}
            onChange={(e) => setPostMessage(e.target.value)}
        />
        <button onClick={sendToBackend}>POST to Backend</button>
        <p>Response: {response}</p>
        </div>
    )
}

export default TestCommunication;