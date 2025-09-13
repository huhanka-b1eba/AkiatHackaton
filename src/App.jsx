import './App.css'
import {BrowserRouter} from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop.jsx";
import AppRouter from "./components/AppRouter.jsx";
import {WordsProvider} from "./context/WordsContext.jsx";
import {LoadingProvider} from "./context/LoadingContext.jsx";
import {AuthProvider} from "./context/AuthContext.jsx";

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
            <WordsProvider>
                <LoadingProvider>
                    <AuthProvider>
                        <AppContent />
                    </AuthProvider>
                </LoadingProvider>
            </WordsProvider>
        </BrowserRouter>
    </>
  )
}

export default App
