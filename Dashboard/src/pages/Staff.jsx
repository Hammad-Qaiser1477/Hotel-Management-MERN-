import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import { FaUserPlus, FaEdit, FaTrash, FaPhone, FaEnvelope } from 'react-icons/fa';
import './Staff.css'; // CSS neeche milegi

const Staff = () => {
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch Staff
  const fetchStaff = async () => {
    try {
      const res = await axios.get('http://localhost:3001/staff');
      if (res.data.success) {
        setStaffList(res.data.staff);
      }
    } catch (error) {
      toast.error("Failed to load staff data");
    } finally {
      setLoading(false);
    }
  };

  // Delete Staff
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to remove this employee?")) {
      try {
        await axios.delete(`http://localhost:3001/staff/${id}`);
        toast.success("Staff Removed Successfully");
        fetchStaff();
      } catch (error) {
        toast.error("Error removing staff");
      }
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  return (
    <div className="page-container">
      <Sidebar />
      <div className="content-area">
        <div className="page-header" style={{borderLeft: '5px solid #34495e'}}>
          <h1>Staff Management</h1>
          <button 
            className="add-btn" 
            style={{backgroundColor: '#34495e'}} 
            onClick={() => navigate('/add-staff')}
          >
            <FaUserPlus /> Add Employee
          </button>
        </div>

        {loading ? <p>Loading Staff...</p> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Contact</th>
                <th>Role</th>
                <th>Shift</th>
                <th>Status</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {staffList.length > 0 ? (
                staffList.map((emp) => (
                  <tr key={emp._id}>
                    <td>
                      <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                        <img 
                            src={emp.imageUrl || "https://placehold.co/40x40?text=User"} 
                            alt={emp.name} 
                            style={{width:'40px', height:'40px', borderRadius:'50%', objectFit:'cover', border:'1px solid #ccc'}}
                            onError={(e) => {e.target.src="https://placehold.co/40x40?text=User"}}
                        />
                        <strong>{emp.name}</strong>
                      </div>
                    </td>
                    
                    <td style={{fontSize:'13px'}}>
                        <div style={{display:'flex', alignItems:'center', gap:'5px', marginBottom:'2px'}}>
                            <FaEnvelope style={{color:'#777'}}/> {emp.email}
                        </div>
                        <div style={{display:'flex', alignItems:'center', gap:'5px'}}>
                            <FaPhone style={{color:'#777'}}/> {emp.phone}
                        </div>
                    </td>
                    
                    <td>
                        <span className={`badge-role role-${emp.role.toLowerCase()}`}>{emp.role}</span>
                    </td>
                    
                    <td>
                        <span className={`badge-shift shift-${emp.shift.toLowerCase()}`}>{emp.shift}</span>
                    </td>

                    <td>
                        <span style={{
                            color: emp.status === 'Active' ? 'green' : 'red', 
                            fontWeight:'bold', fontSize:'12px',
                            background: emp.status === 'Active' ? '#dcfce7' : '#fee2e2',
                            padding: '4px 8px', borderRadius:'4px'
                        }}>
                            {emp.status}
                        </span>
                    </td>

                    <td style={{fontWeight:'bold', color:'#2c3e50'}}>Rs. {emp.salary}</td>
                    
                    <td>
                      <button className="action-icon edit" onClick={() => navigate(`/edit-staff/${emp._id}`)}>
                        <FaEdit />
                      </button>
                      <button className="action-icon delete" onClick={() => handleDelete(emp._id)}>
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="7" className="no-data">No Staff Members Found.</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Staff;