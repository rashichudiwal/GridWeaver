import { useState } from 'react'

function Telemetry() {
  const [nodeName, setNodeName] = useState('')
  const [powerOutput, setPowerOutput] = useState('')
  const [batteryLevel, setBatteryLevel] = useState('')
  const [gridLoad, setGridLoad] = useState('')

  const handleSubmit = (e) => {
  e.preventDefault()
  console.log('SUBMIT HANDLER CALLED')

  console.log({
    nodeName,
    powerOutput,
    batteryLevel,
    gridLoad
  })
}

  return (
    <div>
      <h2>Telemetry</h2>

      <form
  onSubmit={(e) => {
    e.preventDefault()
    alert('FORM SUBMIT EVENT FIRED')
    handleSubmit(e)
  }}
>
        <label htmlFor="nodeName">Grid Node Name</label>
        <input
          id="nodeName"
          value={nodeName}
          onChange={(e) => setNodeName(e.target.value)}
          required
        />

        <label htmlFor="powerOutput">Power Output</label>
        <input
          id="powerOutput"
          type="number"
          value={powerOutput}
          onChange={(e) => setPowerOutput(e.target.value)}
          required
        />

        <label htmlFor="batteryLevel">Battery Level</label>
        <input
          id="batteryLevel"
          type="number"
          value={batteryLevel}
          onChange={(e) => setBatteryLevel(e.target.value)}
          required
        />

        <label htmlFor="gridLoad">Grid Load</label>
        <input
          id="gridLoad"
          type="number"
          value={gridLoad}
          onChange={(e) => setGridLoad(e.target.value)}
          required
        />

        <button type="submit">Test Submit</button>
      </form>
    </div>
  )
}
export default Telemetry
