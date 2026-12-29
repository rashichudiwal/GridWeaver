function Login() {
  return (
    <div className="login-container">
      <div className="login-card">

        <h1>GridWeaver</h1>
        <p>IoT Microgrid State Engine</p>

        <h2>Welcome Back</h2>
        <p>Please login to continue</p>

        <form>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
          />

          <button type="submit">Login</button>
        </form>

      </div>
    </div>
  )
}

export default Login