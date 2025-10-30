import "bootstrap/dist/css/bootstrap.min.css";
import Menu from "./components/Menu";
import { BrowserRouter,   Routes, Route } from "react-router";
import './App.css'
import Home from "./pages/Home";
import Annotation from "./pages/Annotation";
import Book from "./pages/Book";
import Chapter from "./pages/Chapter";
import Verse from "./pages/Verse";
import User from "./pages/User";
import Translation from "./pages/Translation";
import Manuscript from "./pages/Manuscript";

function App() {

  return (
    <>
      <div className="App-content">
        <BrowserRouter>
        <Menu/>
        <Routes>
           <Route path="home" element = {<Home/>}/>
             <Route path="user" element = {<User/>}/>
            <Route path="annotation" element = {<Annotation/>}/>
             <Route path="book" element = {<Book/>}/>
              <Route path="chapter" element = {<Chapter/>}/>
               <Route path="manuscript" element = {<Manuscript/>}/>
               <Route path="verse" element = {<Verse/>}/>
               <Route path="translation" element = {<Translation/>}/>

        </Routes>
        </BrowserRouter>
       
      </div>
     
    </>
  )
}

export default App