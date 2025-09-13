import React, {useContext} from 'react';
import {Navigate, Route, Routes} from "react-router-dom";
import Layout from "../Layout.jsx";
import {privateRoutes, publicRoutes} from "../router/routes.js";
import {AuthContext} from "../context/AuthContext.jsx";

const AppRouter = () => {
    const {isAuth, setIsAuth} = useContext(AuthContext);
    const routes = isAuth ? privateRoutes : publicRoutes;

    return (
        <Routes>
            {routes.map(({path, component: Component}) => {
                return (<Route
                    key={path}
                    path={path}
                    element={
                        <Layout>
                            <Component/>
                        </Layout>
                    }
                />)
            })}
            <Route
                path="*"
                element={<Navigate to={"/"} />}
            />
        </Routes>
    );
};

export default AppRouter;