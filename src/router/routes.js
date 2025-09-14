import Home from "../pages/Home.jsx";
import Chapter from "../pages/Chapter.jsx";
import Survey from "../pages/Survey.jsx";
import Dictionary from "../pages/Dictionary.jsx";
import SignIn from "../pages/SignIn.jsx";
import SignUp from "../pages/SignUp.jsx";
import Test from "../pages/Test.jsx";


export const publicRoutes = [
    { path: "/", component: Home },
    { path: "/signin", component: SignIn },
    { path: "/signup", component: SignUp },
];

export const privateRoutes = [
    { path: "/", component: Home },
    { path: "/chapter", component: Chapter },
    { path: "/survey", component: Survey },
    { path: "/dictionary", component: Dictionary },
    { path: "/signin", component: SignIn },
    { path: "/signup", component: SignUp },
    { path: "/test", component: Test },
];
