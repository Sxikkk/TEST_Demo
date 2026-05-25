import { FC } from 'react'
import {BrowserRouter, Routes, Route, Navigate} from 'react-router' 
import LoginPage from './loginPage';
import App from './App.jsx'

const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/main" element={<App />}>
                    <Route path="login" element={<LoginPage />} />
                    <Route index element={<Navigate to="login" />} />
                </Route>
                <Route path='*' element={<Navigate to="/main"/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default Router;