import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Overview from './pages/Overview';
import Prospects from './pages/Prospects';
import ActivityPage from './pages/ActivityPage';
import Pipeline from './pages/Pipeline';
import SequencesPage from './pages/Sequences';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="prospects" element={<Prospects />} />
          <Route path="activity" element={<ActivityPage />} />
          <Route path="pipeline" element={<Pipeline />} />
          <Route path="sequences" element={<SequencesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
