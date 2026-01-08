
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import PoolList from './pages/PoolList';
import PoolDetail from './pages/PoolDetail';
import CreatePool from './pages/CreatePool';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';
import AddTransaction from './pages/AddTransaction';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Routes WITH Navigation Layout */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/pools" element={<Layout><PoolList /></Layout>} />
        <Route path="/notifications" element={<Layout><Notifications /></Layout>} />
        <Route path="/settings" element={<Layout><Settings /></Layout>} />
        
        {/* Fullscreen Routes (No Bottom Nav) */}
        <Route path="/pool/create" element={<CreatePool />} />
        <Route path="/pool/:id" element={<PoolDetail />} />
        <Route path="/transaction/add" element={<AddTransaction />} />
      </Routes>
    </Router>
  );
};

export default App;
