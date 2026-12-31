import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

const handleLogin = async (event) => {
    event.preventDefault()
    setError('')

    try {
        const response = await axios.post(
            'http://localhost:8080/api/auth/login',
            {
                email: email,
                password: password
            }
        )

        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data))

        navigate('/dashboard')

    } catch (err) {
    console.error(
        'Login failed:',
        err.response?.status,
        err.response?.data || err.message
    )
    setError('Login failed. Please check the browser console.')
   }
}

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>GridWeaver</h1>
        <p>IoT Microgrid State Engine</p>

        <h2>Welcome Back</h2>
        <p>Please login to continue</p>
        {error && <p className="login-error">{error}</p>}

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
 
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

      </div>
    </div>
  )
}

export default Login