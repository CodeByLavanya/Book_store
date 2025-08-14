import './App.css';
import LoginSignup from './Components/Asset/LoginSignup/LoginSignup';
import{BrowserRouter as Router,Routes,Route,Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import Home from './Components/Home';
import Navbar from './Components/navBar';
import Dashboard from './Components/Dashboard';
import Cart from './Components/cart';
// import Login from './Components/Asset/LoginSignup/login';
import ItemDetailPage from './Components/item_Detail_Page';
import Favorites from './Components/Favorites'
import MyAccount from './Components/myAccount'
import Search from './Components/search'
import EditProfile from './Components/EditProfile'
// import AdminDashboard from './Components/AdminDashboard';
// import AddBook from './Components/Addbook';
// import EditBook from './Components/EditBook';
function App() {
  return (
    <Router>
      <div>
      <Routes>
        {/* <Route path="/login" element={<Login/>}/> */}
        <Route path="/home" element={<Home />} />
        <Route path="/Navbar" element={<Navbar />} />
        <Route path="/" element={<LoginSignup />} />
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/Dashboard" element={<Dashboard />}></Route>
        <Route path="/Cart" element={<Cart/>}></Route>
        <Route path="/item_Detail_Page/:id" element={<ItemDetailPage/>}></Route>
        <Route path="/Favorites" element={<Favorites/>}></Route>
        <Route path="/myAccount" element={<MyAccount/>}></Route>
        <Route path="/search" element={<Search/>}></Route>
        {/* <Route path="/admin/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/admin/addbook" element={<AddBook />} />
        <Route path="/admin/editbook" element={<EditBook />} /> */}
        <Route path="/edit-profile" element={<EditProfile />} />
      </Routes>
      </div>
      <ToastContainer />
    </Router>

  );
}


export default App;
