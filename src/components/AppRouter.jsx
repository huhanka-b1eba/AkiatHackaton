import React from 'react';
import {Navigate, Route, Routes} from "react-router-dom";
import Layout from "../Layout.jsx";
import {routes} from "../router/routes.js";

const AppRouter = () => {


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
                element={<Navigate to={"/home"} />}
            />
        </Routes>
    );
};

export default AppRouter;