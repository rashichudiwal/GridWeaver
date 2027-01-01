import { useEffect, useState } from 'react'
import { RefreshCw, Pencil, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function GridNodes() {
  const [gridNodes, setGridNodes] = useState([])
const [loading, setLoading] = useState(true)
const [showForm, setShowForm] = useState(false)
const [editingId, setEditingId] = useState(null)
const [message, setMessage] = useState('')
const [showSuccessPopup, setShowSuccessPopup] = useState(false)

const [formData, setFormData] = useState({
  nodeName: '',
  location: '',
  nodeType: '',
  powerOutput: '',
  batteryLevel: '',
  status: 'ACTIVE'
})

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

  const handleChange = (e) => {
  const { name, value } = e.target

  setFormData({
    ...formData,
    [name]: value
  })
}

const resetForm = () => {
  setFormData({
    nodeName: '',
    location: '',
    nodeType: '',
    powerOutput: '',
    batteryLevel: '',
    status: 'ACTIVE'
  })

  setEditingId(null)
}

const handleAdd = () => {
  resetForm()
  setMessage('')
  setShowForm(true)
}

const handleBack = () => {
  resetForm()
  setMessage('')
  setShowForm(false)
}
const handleSubmit = async () => {
  if (
    !formData.nodeName.trim() ||
    !formData.location.trim() ||
    !formData.nodeType.trim() ||
    formData.powerOutput === '' ||
    formData.batteryLevel === '' ||
    !formData.status
  ) {
    setMessage('Please fill in all fields.')
    return
  }

  const token = localStorage.getItem('token')
  const isEditing = editingId !== null

  const url = isEditing
    ? `http://localhost:8080/api/grid-nodes/${editingId}`
    : 'http://localhost:8080/api/grid-nodes'

  try {
    setMessage('')

    const response = await fetch(url, {
      method: isEditing ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        nodeName: formData.nodeName.trim(),
        location: formData.location.trim(),
        nodeType: formData.nodeType.trim(),
        powerOutput: Number(formData.powerOutput),
        batteryLevel: Number(formData.batteryLevel),
        status: formData.status
      })
    })

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`)
    }

    setMessage(
      isEditing
        ? 'Grid node updated successfully!'
        : 'Grid node added successfully!'
    )

    resetForm()
    setShowForm(false)
    fetchGridNodes()
  } catch (error) {
    console.error('Error saving grid node:', error)
    setMessage('Unable to save grid node. Please try again.')
  }
}
const handleEdit = (node) => {
  setFormData({
    nodeName: node.nodeName || '',
    location: node.location || '',
    nodeType: node.nodeType || '',
    powerOutput: node.powerOutput ?? '',
    batteryLevel: node.batteryLevel ?? '',
    status: node.status || 'ACTIVE'
  })

  setEditingId(node.id)
  setMessage('')
  setShowForm(true)

  window.scrollTo({ top: 0, behavior: 'smooth' })
}
const handleDelete = async (id) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this grid node?'
  )

  if (!confirmed) return

  const token = localStorage.getItem('token')

  try {
    const response = await fetch(
      `http://localhost:8080/api/grid-nodes/${id}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`)
    }

    setMessage('Grid node deleted successfully!')
    setShowSuccessPopup(true)
    fetchGridNodes()
  } catch (error) {
    console.error('Error deleting grid node:', error)
    setMessage('Unable to delete grid node. Please try again.')
  }
}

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

  {!showForm && (
    <>
      <button className="refresh-button" onClick={fetchGridNodes}>
        <RefreshCw size={17} /> Refresh
      </button>

      <button className="add-button" onClick={handleAdd}>
        + Add Grid Node
      </button>
    </>
  )}
</div>
   </div>

      {message && <p className="nodes-message">{message}</p>}

{showForm ? (
  <div className="grid-node-form-container">
    <h3>{editingId ? 'Edit Grid Node' : 'Add Grid Node'}</h3>

    <div className="grid-node-form">
      <div className="form-group">
        <label>Node Name</label>
        <input
          type="text"
          name="nodeName"
          value={formData.nodeName}
          onChange={handleChange}
          placeholder="Enter node name"
        />
      </div>

      <div className="form-group">
        <label>Location</label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Enter location"
        />
      </div>

      <div className="form-group">
        <label>Node Type</label>
        <select
          name="nodeType"
          value={formData.nodeType}
          onChange={handleChange}
          required
        >
          <option value="">Select Node Type</option>
          <option value="Solar">Solar</option>
          <option value="Wind">Wind</option>
          <option value="Hydro">Hydro</option>
          <option value="Generator">Generator</option>
        </select>
      </div>

      <div className="form-group">
        <label>Power Output (kW)</label>
        <input
          type="number"
          name="powerOutput"
          value={formData.powerOutput}
          onChange={handleChange}
          placeholder="Enter power output"
        />
      </div>

      <div className="form-group">
        <label>Battery Level (%)</label>
        <input
          type="number"
          name="batteryLevel"
          value={formData.batteryLevel}
          onChange={handleChange}
          placeholder="Enter battery level"
        />
      </div>

      <div className="form-group">
        <label>Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="ACTIVE">ACTIVE</option>
          <option value="INACTIVE">INACTIVE</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="button" onClick={handleSubmit} disabled={loading}>
          {editingId ? 'Update Grid Node' : 'Save Grid Node'}
        </button>

        <button type="button" onClick={handleBack}>
          Back to Grid Nodes
        </button>
      </div>
    </div>
  </div>
) : loading ? (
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
          <th>Battery State</th>
          <th>Status</th>
          <th>Actions</th>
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
                <span className={`battery-state-badge ${node.batteryState?.toLowerCase() || 'unknown'}`}>
                  {node.batteryState || 'Not available'}
                </span>
              </td>

              <td>
                <span className={`status-badge ${node.status?.toLowerCase()}`}>
                  {node.status}
                </span>
              </td>
              <td>
                <button
                  type="button"
                  className="edit-button"
                  onClick={() => handleEdit(node)}
                  title="Edit Grid Node"
                >
                  <Pencil size={16} />
                </button>

                <button
                  type="button"
                  className="delete-button"
                  onClick={() => handleDelete(node.id)}
                  title="Delete Grid Node"
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="8">No grid nodes found.</td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
)}
  
    {showSuccessPopup && (
      <div className="success-popup-overlay">
        <div className="success-popup">
          <div className="success-popup-icon">✓</div>

          <h3>Deleted Successfully!</h3>

          <p>Grid node has been deleted successfully.</p>

          <button
            onClick={() => setShowSuccessPopup(false)}
          >
            OK
          </button>
        </div>
      </div>
    )}
  </div>
)
}
export default GridNodes