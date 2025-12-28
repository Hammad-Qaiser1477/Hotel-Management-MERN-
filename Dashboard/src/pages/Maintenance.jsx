import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import { FaTools, FaEdit, FaTrash, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import './Maintenance.css'; // CSS neeche hai

const Maintenance = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch Tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:3001/maintenance');
      if (res.data.success) {
        setTasks(res.data.maintenances);
      }
    } catch (error) {
      toast.error("Failed to load maintenance tasks");
    } finally {
      setLoading(false);
    }
  };

  // Delete Task
  const handleDelete = async (id) => {
    if (window.confirm("Mark this task as removed?")) {
      try {
        await axios.delete(`http://localhost:3001/maintenance/${id}`);
        toast.success("Task Removed");
        fetchTasks();
      } catch (error) {
        toast.error("Error removing task");
      }
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="page-container">
      <Sidebar />
      <div className="content-area">
        <div className="page-header" style={{borderLeft: '5px solid #e74c3c'}}>
          <h1><FaTools style={{marginRight:'10px'}}/> Maintenance Log</h1>
          <button 
            className="add-btn" 
            style={{backgroundColor: '#e74c3c'}} 
            onClick={() => navigate('/add-maintenance')}
          >
            + Report Issue
          </button>
        </div>

        {loading ? <p>Loading Tasks...</p> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Room</th>
                <th>Task / Issue</th>
                <th>Priority</th>
                <th>Assigned Staff</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.length > 0 ? (
                tasks.map((task) => (
                  <tr key={task._id}>
                    <td><strong>Room {task.room?.roomNumber || "N/A"}</strong></td>
                    
                    <td>{task.taskName}</td>
                    
                    {/* Priority Badge */}
                    <td>
                        <span className={`badge-priority priority-${task.priority.toLowerCase()}`}>
                            {task.priority === 'High' && <FaExclamationTriangle style={{marginRight:'4px'}}/>}
                            {task.priority}
                        </span>
                    </td>
                    
                    {/* Assigned Staff */}
                    <td>
                        {task.assignedTo ? (
                            <span style={{display:'flex', alignItems:'center', gap:'5px'}}>
                                <img 
                                    src={task.assignedTo.imageUrl || "https://placehold.co/20"} 
                                    style={{width:'20px', height:'20px', borderRadius:'50%'}} 
                                    alt="" 
                                />
                                {task.assignedTo.name}
                            </span>
                        ) : <span style={{color:'#999'}}>Unassigned</span>}
                    </td>

                    {/* Status Badge */}
                    <td>
                        <span className={`badge-status status-${task.status.replace(' ', '-')}`}>
                            {task.status}
                        </span>
                    </td>
                    
                    <td>
                      <button className="action-icon edit" onClick={() => navigate(`/edit-maintenance/${task._id}`)}>
                        <FaEdit />
                      </button>
                      <button className="action-icon delete" onClick={() => handleDelete(task._id)}>
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="6" className="no-data">No Maintenance Issues Reported.</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Maintenance;