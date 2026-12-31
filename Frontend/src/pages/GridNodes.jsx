import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function GridNodes() {
  const [gridNodes, setGridNodes] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const fetchGridNodes = () => {
    const token = localStorage.getItem('token')

    setLoading(true)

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
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchGridNodes()
  }, [])

  return (
    <div className="grid-nodes-page">
    <div className="page-header">
    <div>
        <h2>Grid Nodes</h2>
        <p>Manage and monitor all connected grid nodes.</p>
    </div>

    <div className="page-actions">
        <button
        className="back-button"
        onClick={() => navigate('/dashboard')}
        >
        ← Back to Overview
        </button>

        <button className="refresh-button" onClick={fetchGridNodes}>
        <RefreshCw size={17} /> Refresh
        </button>
    </div>
   </div>

      {loading ? (
        <p>Loading grid nodes...</p>
      ) : (
        <div className="nodes-table-container">
          <table className="nodes-table">
            <thead>
              <tr>
                <th>Node Name</th>
                <th>Location</th>
                <th>Type</th>
                <th>Power Output</th>
                <th>Battery Level</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {gridNodes.length > 0 ? (
                gridNodes.map(node => (
                  <tr key={node.id}>
                    <td>{node.nodeName}</td>
                    <td>{node.location}</td>
                    <td>{node.nodeType}</td>
                    <td>{node.powerOutput} kW</td>
                    <td>{node.batteryLevel}%</td>
                    <td>
                      <span className={`status-badge ${node.status?.toLowerCase()}`}>
                        {node.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">No grid nodes found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default GridNodes