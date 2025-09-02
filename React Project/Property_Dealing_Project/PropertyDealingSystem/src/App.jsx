
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SellerDetails from './components/SellerDetails';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import AboutUs from './components/AboutUs';
import GetInTouch from './components/GetInTouch';
import PropertyFeaturing from './components/PropertyFeaturing';
import TransactionDetails from './components/TransactionDetails';
import PayByMobile from './components/PayByMobile';
import BuyerDetails from './components/BuyerDetails';
import PayByBank from './components/PayByBank';
import FavouriteResults from './components/FavouriteResults';
import SearchResults from './components/SearchResults';
import Signup from './components/Signup';
import SellingProperty from './components/SellingProperty';
import InteriorDetails from './components/InteriorDetails';
import UpdatePassword from './components/UpdatePassword';
import Home from './components/Home';
import Exterior from './components/Exterior'
import Interior from './components/Interior'
import FeedbackForm from './components/FeedbackForm'
import RentingProperty from './components/RentingProperty';
import Login from './components/Login'




function App() {
  return (
    <Router>
      <Header/>
      <Routes>
        <Route path='/' element={<Home />} /> 
        <Route path='/SellingProperty' element={<SellingProperty />} />
        <Route path='/SearchResults' element={<SearchResults />} />
        <Route path='/InteriorDetails/:propertyId' element={<InteriorDetails />} />
        <Route path='/RentingProperty' element={<RentingProperty/>} />
        <Route path='/UpdatePassword' element={<UpdatePassword />} />
        <Route path='/Signup' element={<Signup/>} />
        <Route path='/FavouriteResults' element={<FavouriteResults/>} />
        <Route path='/SellerDetails' element={<SellerDetails />} /> 
        <Route path='/AboutUs' element={<AboutUs />} />
        <Route path='/GetInTouch' element={<GetInTouch />} />
        <Route path='/BuyerDetails' element={<BuyerDetails />} />
        <Route path='/PropertyFeaturing' element={<PropertyFeaturing />} />
        <Route path='/PayByBank' element={<PayByBank />} />
        <Route path='/PayByMobile' element={<PayByMobile />} />
        <Route path='/TransactionDetails' element={<TransactionDetails />} />
        <Route path='/Exterior' element={<Exterior />} />
        <Route path='/Interior' element={<Interior />} />
        
        <Route path='/FeedbackForm' element={<FeedbackForm/>} />
        <Route path='/Login' element={<Login />} />

      </Routes>
    </Router>
  );
}

export default App;
