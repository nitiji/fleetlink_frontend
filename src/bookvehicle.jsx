import { useState, useEffect } from 'react';
import { postApiAuth, getApiAuth } from './service/service.js'
import { useNavigate } from 'react-router-dom';

function Bookvehicle() {
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  const url = "http://localhost:4000/api/vehicle/available";
  const book_url = "http://localhost:4000/api/book";
  const [searchData, setSearchData] = useState({
    capacity: '',
    fromPincode: '',
    toPincode: '',
    startTime: ''
  });

  const [vehicles, setVehicles] = useState([]);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setSearchData({ ...searchData, [e.target.name]: e.target.value });
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    const start = new Date(searchData.startTime);
    const isoStartTime = start.toISOString(); // e.g 2025-09-01T12:00:00.000Z

    const payload = {
      ...searchData,
      startTime: isoStartTime,
    };

    try {
      const response = await getApiAuth(url, payload);
      if (response.status === 200) {
        setVehicles(response.availableVehicles || []);
        setMessage('');
      } else {
        setMessage(response.message || 'Something went wrong while fetching vehicles');
      }
    } catch (error) {
      console.error('Search Error:', error);
      setMessage('Server error occurred while searching.');
    }
  };

  const handleBook = async (vehicleId) => {
    console.log("booking", vehicleId);
    try {
      const bookingData = {
        vehicleId: vehicleId,
        fromPincode: searchData.fromPincode,
        toPincode: searchData.toPincode,
        startTime: searchData.startTime
      };

      console.log("after booking data", bookingData);
      const result = await postApiAuth(book_url, bookingData);
      console.log("result", result);
      if (result.status === 201) {
        alert('Booking successful!');
        setMessage(`Vehicle booked successfully!`);
        navigate("/addvehicle")
      } else if (result.status === 409) {
        alert(result.messages || 'Conflict: Already booked.');
        setMessage('Vehicle is already booked during this time.');
      } else {
        setMessage(result.message || 'Booking failed.');
      }
    } catch (error) {
      console.error('Booking Error:', error);
      setMessage('Server error occurred while booking.');
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card p-4 shadow-sm mb-4">
            <h4 className="mb-3">Search for Available Vehicles</h4>
            <form onSubmit={handleSearch}>
              <div className="mb-3">
                <input
                  type="text"
                  name="capacity"
                  className="form-control"
                  placeholder="Capacity Required (KG)"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  name="fromPincode"
                  className="form-control"
                  placeholder="From Pincode"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  name="toPincode"
                  className="form-control"
                  placeholder="To Pincode"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-4">
                <input
                  type="datetime-local"
                  name="startTime"
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="d-grid">
                <button type="submit" className="btn btn-primary">
                  Search Availability
                </button>
              </div>
            </form>
          </div>

          {/* Result Section */}
          <h5 className="mb-3">Available Vehicles</h5>
          {vehicles.length === 0 && <p>No vehicles found, Try another search.</p>}

          {vehicles.map(vehicle => (
            <div className="card mb-3 shadow-sm" key={vehicle._id}>
              <div className="card-body d-flex justify-content-between align-items-center flex-wrap">
                <div>
                  <h5 className="card-title mb-2">{vehicle.vehicle_name}</h5>
                  <p className="card-text mb-1"><strong>Capacity:</strong> {vehicle.capacity} KG</p>
                  <p className="card-text mb-1"><strong>Tyres:</strong> {vehicle.tyres || '-'}</p>
                  <p className="card-text mb-1"><strong>Timeduration</strong> {vehicle.duration || '-'} Hours</p>

                </div>
                <button className="btn btn-success mt-3 mt-md-0" onClick={() => handleBook(vehicle._id,)}>
                  Book Now
                </button>
              </div>
            </div>
          ))}

          {message && (
            <div className="alert alert-info mt-3" role="alert">
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Bookvehicle;

