import './App.css'
import {BrowserRouter} from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop.jsx";
import AppRouter from "./components/AppRouter.jsx";

function AppContent() {

    return (
        <>
            <ScrollToTop />
            <AppRouter />
        </>
    )
}


function App() {

  return (
    <>
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    </>
  )
}

export default App
