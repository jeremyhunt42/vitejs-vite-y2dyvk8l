import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import Contacts from './pages/Contacts';
import Organizations from './pages/Organizations';
import Funds from './pages/Funds';
import FundDetail from './pages/FundDetail';
import Investments from './pages/Investments';
import Analytics from './pages/Analytics';
import Activities from './pages/Activities';
import Settings from './pages/Settings';
import Pipeline from './pages/Pipeline';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="organizations" element={<Organizations />} />
          <Route path="organizations/:id" element={<Organizations />} />
          <Route path="funds" element={<Funds />} />
          <Route path="funds/:id" element={<FundDetail />} />
          <Route path="pipeline" element={<Pipeline />} />
          <Route path="investments" element={<Investments />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="activities" element={<Activities />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;