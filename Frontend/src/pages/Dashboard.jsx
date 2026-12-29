import { useEffect, useState } from 'react'
import { Activity, BatteryCharging, Zap, Network } from 'lucide-react'
import '../App.css'

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [gridNodes, setGridNodes] = useState([])

  useEffect(() => {
    fetch('http://localhost:8080/api/grid-nodes')
      .then(response => response.json())
      .then(data => setGridNodes(data))
      .catch(error => console.error('Error fetching grid nodes:', error))
  }, [])

  return (
    <div className="dashboard">

      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <h2>GridWeaver</h2>

        <nav>
          <a className="active" href="#">Dashboard</a>
          <a href="#">Grid Nodes</a>
          <a href="#">Telemetry</a>
          <a href="#">Battery Management</a>
          <a href="#">Live Map</a>
          <a href="#">Event Logs</a>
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
          <h2>Microgrid Overview</h2>

          <div className="dashboard-cards">

            <div className="dashboard-card">
              <Network size={28} />
              <h3>Total Grid Nodes</h3>
              <p>{gridNodes.length}</p>
            </div>

            <div className="dashboard-card">
              <Activity size={28} />
              <h3>Active Nodes</h3>
              <p>{gridNodes.filter(node => node.status === 'ACTIVE').length}</p>
            </div>

            <div className="dashboard-card">
              <Zap size={28} />
              <h3>Total Power Output</h3>
              <p>{gridNodes.reduce((total, node) => total + (node.powerOutput || 0), 0).toFixed(1)} kW</p>
            </div>

            <div className="dashboard-card">
              <BatteryCharging size={28} />
              <h3>Average Battery Level</h3>
              <p>
                {gridNodes.length
                  ? (gridNodes.reduce((total, node) => total + (node.batteryLevel || 0), 0) / gridNodes.length).toFixed(1)
                  : 0}%
              </p>
            </div>

          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard