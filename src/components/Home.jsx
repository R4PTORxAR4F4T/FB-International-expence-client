import React from 'react';
import Navabr from './Navabr';
import { Outlet } from 'react-router-dom';
import Dashboard from './Dashboard';
import ShowExpense from './ShowExpense';

const Home = () => {
    return (
        <div>
            <Navabr></Navabr>
            <ShowExpense></ShowExpense>
        </div>
    );
};

export default Home;