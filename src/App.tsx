import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './sections/Landing';
import Universe from './sections/Universe';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/universe" element={<Universe />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
