import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { postApiAuth } from './service/service.js'

function Addvehicle() {
  const [formData, setFormData] = useState({ vehicle_name: '', capacity: '', tyres: '' });
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  const url = "http://localhost:4000/api/vehicle"
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Vehicle Data:', formData);
    try {
      const result = await postApiAuth(url, {
        vehicle_name: formData.vehicle_name,
        capacity: formData.capacity,
        tyres: formData.tyres
      });
      if (result.status == 201) {
        alert(result.message)
      }
      console.log('API Response:', result);
    } catch (error) {
      console.error('API Error:', error);
    }
  };

  const handleGoToSearchBook = () => {
    navigate('/booking');
  };
  const logout = () => {
    localStorage.clear();
    alert("Logout successfully");
  }
  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="position-relative w-100" style={{ maxWidth: '500px' }}>

        {/* Book button - top right */}
        <button
          onClick={handleGoToSearchBook}
          className="btn btn-secondary position-absolute top-0 end-0"
        >
          Book
        </button>

        {/* Vehicle form */}
        <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">
          <h4 className="text-center mb-4">Add New Vehicle</h4>

          <div className="mb-3">
            <input
              name="vehicle_name"
              className="form-control"
              placeholder="Vehicle Name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              name="capacity"
              type="text"
              className="form-control"
              placeholder="Capacity (KG)"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              name="tyres"
              type="text"
              className="form-control"
              placeholder="Tyres"
              onChange={handleChange}
              required
            />
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-primary">Submit</button>

          </div>
        </form>
        <div className="d-grid">
          <button className="btn btn-warning" onClick={logout}>Logout</button>
        </div>


      </div>
    </div>
  );
}

export default Addvehicle;
