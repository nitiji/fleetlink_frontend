import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { postApi } from './service/service.js'

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const navigate = useNavigate();
  const url = "http://localhost:4000/api/login";
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Login Data:', formData);
    try {
      const result = await postApi(url, {
        email: formData.email,
        password: formData.password
      });
      localStorage.setItem('authToken', result.data.token);
      if (result.status == 200) {
        alert(result.message)
        navigate('/addvehicle')
      }
      console.log('API Response:', result);
    } catch (error) {
      console.error('API Error:', error);
    }
  };

  const goToSignup = () => {
    navigate('/signup');
  };

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="position-relative w-100" style={{ maxWidth: '500px' }}>

        {/* Signup button - top right */}
        <button
          onClick={goToSignup}
          className="btn btn-secondary position-absolute top-0 end-0"
        >
          Signup
        </button>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">
          <h4 className="text-center mb-4">Login</h4>
          <div className="mb-3">
            <input
              name="email"
              type="email"
              className="form-control"
              placeholder="Email"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              name="password"
              type="password"
              className="form-control"
              placeholder="Password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-primary">Login</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
