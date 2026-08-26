import './App.css'

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Contacts from './pages/Contacts';
import SingUp from './pages/Sing-up';


function App() {
  

  return <BrowserRouter>
    <Routes>
      <Route path="/contacts" element={<Contacts/>}/>
      <Route path="/contacts/sing-up" element={<SingUp/>} />
    </Routes>
  </BrowserRouter>


}

export default App
