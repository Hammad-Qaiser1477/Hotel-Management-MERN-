import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './Rooms.css';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Rooms Fetch Karna
  const fetchRooms = async () => {
    try {
      const res = await axios.get('http://localhost:3001/room');
      if (res.data.success) {
        setRooms(res.data.rooms);
      }
    } catch (error) {
      toast.error("Error fetching rooms");
    } finally {
      setLoading(false);
    }
  };

  // Delete Room Logic
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this room?")) {
      try {
        await axios.delete(`http://localhost:3001/room/${id}`);
        toast.success("Room Deleted Successfully");
        fetchRooms();
      } catch (error) {
        toast.error("Failed to delete room");
      }
    }
  };

  // Edit Button Action
  const handleEdit = (id) => {
    navigate(`/edit-room/${id}`);
  };

  // Image Error Handler (Jisse Crash nahi hoga)
  const handleImageError = (e) => {
    e.target.onerror = null; // Loop rokne ke liye
    e.target.src = "https://placehold.co/60x40?text=No+Image"; // Naya reliable placeholder
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  return (
    <div className="page-container">
      <Sidebar />
      
      <div className="content-area">
        <div className="page-header">
          <h1>Manage Rooms</h1>
          <button className="add-btn" onClick={() => navigate('/add-room')}>
            + Add New Room
          </button>
        </div>

        {loading ? (
          <p>Loading Rooms...</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Room No</th>
                <th>Type</th>
                <th>Price / Night</th>
                <th>Price / Hour</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rooms.length > 0 ? (
                rooms.map((room) => (
                  <tr key={room._id}>
                    <td>
                      <img 
                        // Agar image array hai to pehli image, nahi to placeholder
                        src={room.images && room.images.length > 0 ? room.images[0] : "https://placehold.co/60x40?text=No+Image"} 
                        alt="Room" 
                        className="room-image"
                        onError={handleImageError} // <--- Ye function crash rokega
                      />
                    </td>
                    <td>
                      <span className="room-number">{room.roomNumber}</span>
                    </td>
                    <td>
                      <span className="type-badge">{room.type}</span>
                    </td>
                    <td className="price-text">Rs. {room.pricePerNight}</td>
                    <td>Rs. {room.pricePerHour}</td>
                    <td>
                      {/* Edit Button */}
                      <button 
                        className="edit-btn" 
                        style={{
                          marginRight: '8px', 
                          padding: '6px 12px', 
                          background: '#f39c12', 
                          color: 'white', 
                          border: 'none', 
                          borderRadius: '4px', 
                          cursor: 'pointer'
                        }}
                        onClick={() => handleEdit(room._id)}
                      >
                        Edit
                      </button>
                      
                      {/* Delete Button */}
                      <button className="delete-btn" onClick={() => handleDelete(room._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-data">
                    No Rooms Found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Rooms;