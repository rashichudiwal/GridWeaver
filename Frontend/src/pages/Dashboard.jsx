import { useEffect, useState } from 'react'
import { Activity,BatteryCharging,Zap,Network,MapPin,ClipboardList} from 'lucide-react'
import { Link, Outlet } from 'react-router-dom'
import '../App.css'

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [gridNodes, setGridNodes] = useState([])

      useEffect(() => {
      const token = localStorage.getItem('token')

      fetch('http://localhost:8080/api/grid-nodes', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
        .then(response => {
          if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`)
          }
          return response.json()
        })
        .then(data => setGridNodes(data))
        .catch(error => console.error('Error fetching grid nodes:', error))
    }, [])

  return (
    <div className="dashboard">

      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <h2>GridWeaver</h2>

        <nav>
            <Link to="/dashboard/grid-nodes"><Network size={18} /> Grid Nodes</Link>
            <Link to="/dashboard/telemetry"><Activity size={18} /> Telemetry</Link>
            <Link to="/dashboard/battery"><BatteryCharging size={18} /> Battery Management</Link>
            <Link to="/dashboard/live-map"><MapPin size={18} /> Live Map</Link>
            <Link to="/dashboard/event-logs"><ClipboardList size={18} /> Event Logs</Link>
        </nav>
      </aside>

      <div className="main-content">
        <header className="dashboard-header">
          <button
            className="menu-button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

          <h1>Microgrid Monitoring</h1>
          <p>IoT Microgrid State Engine</p>
        </header>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Dashboard