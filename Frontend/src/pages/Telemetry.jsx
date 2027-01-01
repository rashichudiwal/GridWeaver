import { useEffect, useState } from 'react'
import {
  Activity,
  Send,
  RefreshCw,
  Pencil,
  Trash2,
  X
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function Telemetry() {
  const [formData, setFormData] = useState({
    nodeName: '',
    powerOutput: '',
    batteryLevel: '',
    gridLoad: ''
  })

  const [records, setRecords] = useState([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const fetchTelemetry = async () => {
    if (!token) {
      setMessage('Please login again.')
      return
    }

    setFetching(true)

    try {
      const response = await fetch(
        'http://localhost:8080/api/telemetry',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (!response.ok) {
        throw new Error('Failed to fetch telemetry records.')
      }

      const data = await response.json()
      setRecords(data)

    } catch (error) {
      console.error('Fetch error:', error)
      setMessage(error.message)

    } finally {
      setFetching(false)
    }
  }

  useEffect(() => {
    fetchTelemetry()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const resetForm = () => {
    setFormData({
      nodeName: '',
      powerOutput: '',
      batteryLevel: '',
      gridLoad: ''
    })
    setEditingId(null)
  }

  const handleSubmit = async () => {
    if (
      !formData.nodeName.trim() ||
      formData.powerOutput === '' ||
      formData.batteryLevel === '' ||
      formData.gridLoad === ''
    ) {
      setMessage('Please fill in all fields.')
      return
    }

    if (!token) {
      setMessage('Please login again.')
      return
    }

    setLoading(true)
    setMessage('')
   

    const payload = {
      gridNode: {
        nodeName: formData.nodeName.trim()
      },
      powerOutput: Number(formData.powerOutput),
      batteryLevel: Number(formData.batteryLevel),
      gridLoad: Number(formData.gridLoad)
    }

    try {
      const response = await fetch(
        editingId
          ? `http://localhost:8080/api/telemetry/${editingId}`
          : 'http://localhost:8080/api/telemetry',
        {
          method: editingId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        }
      )

      const result = await response.text()

      if (!response.ok) {
        throw new Error(result || 'Request failed.')
      }

      setMessage(
        editingId
          ? 'Telemetry updated successfully!'
          : result
      )

      resetForm()
      setShowForm(false)
      await fetchTelemetry()

    } catch (error) {
      console.error('Telemetry save error:', error)
      setMessage(error.message)

    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (record) => {
    setEditingId(record.id)

    setFormData({
      nodeName: record.nodeName,
      powerOutput: String(record.powerOutput),
      batteryLevel: String(record.batteryLevel),
      gridLoad: String(record.gridLoad)
    })

    setMessage('')
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete telemetry record ${id}?`
    )

    if (!confirmed) return

    try {
      const response = await fetch(
        `http://localhost:8080/api/telemetry/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const result = await response.text()

      if (!response.ok) {
        throw new Error(result || 'Failed to delete record.')
      }

      setMessage('Telemetry record deleted successfully!')

      if (editingId === id) {
        resetForm()
      }

      await fetchTelemetry()

    } catch (error) {
      console.error('Delete error:', error)
      setMessage(error.message)
    }
  }

  
  return (
    <div className="telemetry-page">

      <div className="page-header">
        <div>
          <h2>Telemetry Management</h2>
          <p>Submit and monitor grid node readings.</p>
        </div>

        <button
          type="button"
          className="back-button"
          onClick={() => navigate('/dashboard')}
        >
          ← Back to Overview
        </button>
      </div>

      {!showForm && (
        <div className="telemetry-form-container telemetry-history-container">

          <div className="page-header">
            <h3>Telemetry History</h3>

            <div className="telemetry-actions">
              <button
                type="button"
                className="refresh-button"
                onClick={fetchTelemetry}
                disabled={fetching}
              >
                <RefreshCw size={16} />
                {fetching ? 'Refreshing...' : 'Refresh'}
              </button>

              <button
                type="button"
                className="refresh-button"
                onClick={() => {
                  resetForm()
                  setMessage('')
                  setShowForm(true)
                }}
              >
                + Add Telemetry
              </button>
            </div>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Grid Node</th>
                  <th>Power Output</th>
                  <th>Battery Level</th>
                  <th>Grid Load</th>
                  <th>Timestamp</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {records.length > 0 ? (
                  records.map((record) => (
                    <tr key={record.id}>
                      <td>{record.id}</td>
                      <td>{record.nodeName}</td>
                      <td>{record.powerOutput} kW</td>
                      <td>{record.batteryLevel}%</td>
                      <td>{record.gridLoad}</td>
                      <td>
                        {new Date(record.timestamp).toLocaleString()}
                      </td>
                      <td>
                        <div className="telemetry-actions">
                          <button
                            type="button"
                            className="edit-button"
                            onClick={() => handleEdit(record)}
                            title="Edit"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            className="delete-button"
                            onClick={() => handleDelete(record.id)}
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7">
                      {fetching
                        ? 'Loading telemetry records...'
                        : 'No telemetry records found.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {message && (
            <p className="telemetry-message">{message}</p>
          )}

        </div>
      )}

      {showForm && (
        <div className="telemetry-form-container">

          <button
            type="button"
            className="back-button"
            onClick={() => {
              resetForm()
              setMessage('')
              setShowForm(false)
            }}
          >
            ← Back to Telemetry History
          </button>

          <h3>
            <Activity size={20} />
            {editingId ? 'Edit Telemetry' : 'Submit Telemetry'}
          </h3>

          <div className="form-group">
            <label htmlFor="nodeName">Grid Node Name</label>
            <input
              id="nodeName"
              name="nodeName"
              type="text"
              value={formData.nodeName}
              onChange={handleChange}
              placeholder="Enter grid node name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="powerOutput">Power Output (kW)</label>
            <input
              id="powerOutput"
              name="powerOutput"
              type="number"
              value={formData.powerOutput}
              onChange={handleChange}
              placeholder="Enter power output"
            />
          </div>

          <div className="form-group">
            <label htmlFor="batteryLevel">Battery Level (%)</label>
            <input
              id="batteryLevel"
              name="batteryLevel"
              type="number"
              value={formData.batteryLevel}
              onChange={handleChange}
              placeholder="Enter battery level"
            />
          </div>

          <div className="form-group">
            <label htmlFor="gridLoad">Grid Load</label>
            <input
              id="gridLoad"
              name="gridLoad"
              type="number"
              value={formData.gridLoad}
              onChange={handleChange}
              placeholder="Enter grid load"
            />
          </div>

          <button
            type="button"
            className="refresh-button"
            disabled={loading}
            onClick={handleSubmit}
          >
            <Send size={17} />
            {loading
              ? 'Saving...'
              : editingId
                ? 'Update Telemetry'
                : 'Submit Telemetry'}
          </button>

          {message && (
            <p className="telemetry-message">{message}</p>
          )}

        </div>
      )}

    </div>
  )
}

export default Telemetry
