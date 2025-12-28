import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  
  // Dynamic Data State
  const [stats, setStats] = useState({
    totalRooms: 0,
    activeBookings: 0,
    totalStaff: 0,
    totalRevenue: 0
  });
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token) {
      navigate('/');
    } else {
      if (userData) setUser(JSON.parse(userData));
      fetchStats();
    }
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get('http://localhost:3001/dashboard/stats');
      if (res.data.success) {
        setStats(res.data.stats);
        
        // Chart data format (Backend _id bhejta hai date ke liye, hum usse 'name' banayenge)
        const formattedChart = res.data.chartData.map(item => ({
            name: item._id, // Date (e.g., "2025-12-24")
            Income: item.amount
        }));
        setChartData(formattedChart);
      }
    } catch (error) {
      console.error("Dashboard Error", error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-content">
        
        <div className="dashboard-header">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Welcome back, {user.name}!</p>
          </div>
          <div className="role-badge">
            <strong>Role: </strong><span>{user.role}</span>
          </div>
        </div>

        {/* --- DYNAMIC STATS CARDS --- */}
        <div className="stats-grid">
          
          <div className="stat-card">
            <h3>Total Rooms</h3>
            <p>{stats.totalRooms}</p>
          </div>

          <div className="stat-card">
            <h3>Active Bookings</h3>
            <p className="num-green">{stats.activeBookings}</p>
          </div>

          <div className="stat-card">
            <h3>Total Staff</h3>
            <p className="num-blue">{stats.totalStaff}</p>
          </div>

          <div className="stat-card">
            <h3>Total Revenue</h3>
            <p className="num-orange">Rs. {stats.totalRevenue.toLocaleString()}</p>
          </div>

        </div>

        {/* --- CHART SECTION --- */}
        <div className="chart-section">
            <h2>Revenue Analytics</h2>
            <div className="chart-box">
                {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#27ae60" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="#27ae60" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="name" stroke="#555" />
                            <YAxis />
                            <CartesianGrid strokeDasharray="3 3" />
                            <Tooltip />
                            <Area type="monotone" dataKey="Income" stroke="#27ae60" fillOpacity={1} fill="url(#colorIncome)" />
                        </AreaChart>
                    </ResponsiveContainer>
                ) : (
                    <p style={{textAlign:'center', padding:'50px', color:'#999'}}>Not enough payment data to show chart.</p>
                )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;