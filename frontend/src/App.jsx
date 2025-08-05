// Use here as Test(as a local variable) and the file realtive path is ./component/Test.jsx
import Test from "./pages/Test/Test.jsx"; 
import Footer from "./components/Footer/Footer.jsx"

function App() {

    return (
      <div>
        <Test name="Peter"/>
        <Footer />
      </div>
    );
}

export default App;