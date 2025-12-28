import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './AddBooking.css';

const AddMaintenance = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [rooms, setRooms] = useState([]);
  const [staffList, setStaffList] = useState([]);

  const [formData, setFormData] = useState({
    room: '',
    taskName: '',
    priority: 'Medium',
    status: 'Pending',
    assignedTo: ''
  });

  useEffect(() => {
    // 1. Fetch Rooms
    axios.get('http://localhost:3001/room').then(res => { 
        if(res.data.success) setRooms(res.data.rooms); 
    });

    // 2. Fetch Staff (WITH FILTER)
    axios.get('http://localhost:3001/staff').then(res => { 
        if(res.data.success) {
            // --- LOGIC CHANGE IS HERE ---
            // Sirf wo staff dikhao jo Maintenance ka kaam kar sakta hai
            const relevantStaff = res.data.staff.filter(emp => 
                emp.role === 'Housekeeping' || 
                emp.role === 'Security' || 
                emp.role === 'Maintenance' // Agar future mein ye role add karo
            );
            setStaffList(relevantStaff); 
        }
    });

    // 3. Edit Mode Data
    if (isEditMode) {
      const fetchTask = async () => {
        try {
          const res = await axios.get(`http://localhost:3001/maintenance/${id}`);
          if (res.data.success) {
            const data = res.data.maintenance;
            setFormData({
              room: data.room?._id || data.room,
              taskName: data.taskName,
              priority: data.priority,
              status: data.status,
              assignedTo: data.assignedTo?._id || data.assignedTo || ''
            });
          }
        } catch (err) { toast.error("Could not load task details"); }
      };
      fetchTask();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditMode) {
        await axios.put(`http://localhost:3001/maintenance/${id}`, formData);
        toast.success("Task Updated!");
      } else {
        await axios.post('http://localhost:3001/maintenance', formData);
        toast.success("Issue Reported!");
      }
      navigate('/maintenance');
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation Failed");
    }
  };

  return (
    <div className="booking-form-container">
      <Sidebar />
      <div className="booking-form-content">
        <div className="booking-card" style={{borderTop: '5px solid #e74c3c'}}>
          <h2>{isEditMode ? "Update Maintenance Task" : "Report Maintenance Issue"}</h2>
          
          <form onSubmit={handleSubmit}>
            
            <div className="form-group">
                <label>Select Room</label>
                <select name="room" value={formData.room} onChange={handleChange} required>
                    <option value="">-- Choose Room --</option>
                    {rooms.map((r) => (
                        <option key={r._id} value={r._id}>Room {r.roomNumber}</option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label>Issue / Task Name</label>
                <input 
                    type="text" 
                    name="taskName" 
                    value={formData.taskName} 
                    onChange={handleChange} 
                    required 
                    placeholder="e.g. AC Not Cooling / Tap Leaking" 
                />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label>Priority</label>
                    <select name="priority" value={formData.priority} onChange={handleChange}>
                        <option value="Low">Low (Can wait)</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High (Urgent!)</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Current Status</label>
                    <select name="status" value={formData.status} onChange={handleChange}>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>
            </div>

            <div className="form-group">
                <label>Assign to Staff (Housekeeping/Security)</label>
                <select name="assignedTo" value={formData.assignedTo} onChange={handleChange}>
                    <option value="">-- Unassigned --</option>
                    {staffList.map((s) => (
                        <option key={s._id} value={s._id}>{s.name} ({s.role})</option>
                    ))}
                </select>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={() => navigate('/maintenance')}>Cancel</button>
              <button type="submit" className="btn-submit" style={{backgroundColor: '#e74c3c'}}>
                {isEditMode ? "Update Task" : "Report Issue"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddMaintenance;