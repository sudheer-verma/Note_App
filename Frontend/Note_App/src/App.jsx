import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import CreateNote from './pages/CreateNote';
import EditNote from './pages/EditNote';
import Home from './pages/Home';
import NoteDetails from './pages/NoteDetails';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateNote />} />
        <Route path="/notes/:id" element={<NoteDetails />} />
        <Route path="/notes/:id/edit" element={<EditNote />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
