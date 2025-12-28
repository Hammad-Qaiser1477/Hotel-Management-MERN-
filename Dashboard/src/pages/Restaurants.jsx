import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import { FaEye, FaEdit, FaTrash, FaTimes } from 'react-icons/fa'; // Icons
import './Restaurants.css';

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const fetchRestaurants = async () => {
    try {
      const res = await axios.get('http://localhost:3001/resturant');
      if (res.data.success) {
        setRestaurants(res.data.resturants);
      }
    } catch (error) {
      toast.error("Failed to load restaurants");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this restaurant?")) {
      try {
        await axios.delete(`http://localhost:3001/resturant/${id}`);
        toast.success("Restaurant Deleted");
        fetchRestaurants();
      } catch (error) {
        toast.error("Error deleting restaurant");
      }
    }
  };

  // View Menu Button Logic
  const handleViewMenu = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedRestaurant(null);
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  return (
    <div className="page-container">
      <Sidebar />
      <div className="content-area">
        <div className="page-header">
          <h1>Restaurants & Menus</h1>
          <button className="add-btn" onClick={() => navigate('/add-restaurant')}>+ Add Restaurant</button>
        </div>

        {loading ? <p>Loading...</p> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Timings</th>
                <th>Total Items</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {restaurants.length > 0 ? (
                restaurants.map((rest) => (
                  <tr key={rest._id}>
                    <td><strong>{rest.name}</strong></td>
                    <td>{rest.timings}</td>
                    <td>
                      <span style={{background:'#fcefdc', color:'#e67e22', padding:'4px 10px', borderRadius:'15px', fontWeight:'bold', fontSize:'12px'}}>
                        {rest.menu ? rest.menu.length : 0} Dishes
                      </span>
                    </td>
                    <td>
                      {/* View Menu Button */}
                      <button className="action-btn btn-view" onClick={() => handleViewMenu(rest)}>
                        <FaEye /> View
                      </button>
                      
                      {/* Edit Button */}
                      <button className="action-btn btn-edit" onClick={() => navigate(`/edit-restaurant/${rest._id}`)}>
                        <FaEdit /> Edit
                      </button>
                      
                      {/* Delete Button */}
                      <button className="action-btn btn-delete" onClick={() => handleDelete(rest._id)}>
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="4" style={{textAlign:'center', padding:'20px'}}>No Restaurants Found</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* --- MENU MODAL (POPUP) --- */}
      {showModal && selectedRestaurant && (
        <div className="menu-modal-overlay">
          <div className="menu-modal">
            
            <div className="modal-header">
              <h2>Menu: {selectedRestaurant.name}</h2>
              <button className="btn-close" onClick={closeModal}><FaTimes /></button>
            </div>

            <div className="modal-body">
              {selectedRestaurant.menu && selectedRestaurant.menu.length > 0 ? (
                <div className="menu-view-grid">
                  {selectedRestaurant.menu.map((item, index) => (
                    <div key={index} className="menu-view-card">
                      <img 
                        src={item.image || "https://placehold.co/200x140?text=Yummy"} 
                        alt={item.itemName} 
                        className="menu-view-img"
                        onError={(e) => {e.target.src="https://placehold.co/200x140?text=No+Img"}}
                      />
                      <div className="menu-view-info">
                        <h4>{item.itemName}</h4>
                        <p>{item.category}</p>
                        <span className="menu-view-price">Rs. {item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{textAlign:'center', padding:'20px', color:'#777'}}>No items added to this menu yet.</p>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Restaurants;