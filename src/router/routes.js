import Home from "../pages/Home.jsx";
import Chapter from "../pages/Chapter.jsx";
import Survey from "../pages/Survey.jsx";
import Dictionary from "../pages/Dictionary.jsx";
import SignIn from "../pages/SignIn.jsx";
import SignUp from "../pages/SignUp.jsx";


export const routes = [
    { path: "/", component: Home },
    { path: "/chapter", component: Chapter },
    { path: "/survey", component: Survey },
    { path: "/dictionary", component: Dictionary },
    { path: "/signin", component: SignIn },
    { path: "/signup", component: SignUp },
];
