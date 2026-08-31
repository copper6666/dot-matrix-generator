import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DotMatrixEditor from '../components/DotMatrixEditor';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DotMatrixEditor />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
