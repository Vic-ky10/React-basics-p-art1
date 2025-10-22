import Footer from "./components/Footer";
import Header from "./components/Header";
import JSXRules from "./components/JSXRules";
import MainContent from "./components/MainContent";
import Welcome from "./components/WelcomeMessages";

function App(){
    return (
       
          <>
            <Header />
              <MainContent />
            <Footer />
            < Welcome />
            <JSXRules />
          
          </>
      
    )
}

export default App;