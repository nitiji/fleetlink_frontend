import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { postApi } from './service/service.js'
function Signup() {
    const navigate = useNavigate();
    const url = "http://localhost:4000/api/register";
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        password: '',
    });
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Signup Data:', formData);
        try {
            const result = await postApi(url, {
                name: formData.name,
                email: formData.email,
                mobile: formData.mobile,
                password: formData.password
            });
            if (result.status == 201) {
                alert(result.message)
            }
            console.log('API Response:', result);
        } catch (error) {
            console.error('API Error:', error);
        }
    };

    const goToLogin = () => {
        navigate('/login');
    };

    return (
        <div className="container vh-100 d-flex justify-content-center align-items-center">
            <div className="position-relative w-100" style={{ maxWidth: '500px' }}>
                <button
                    onClick={goToLogin}
                    className="btn btn-secondary position-absolute top-0 end-0" > Login
                </button>

                {/* Signup form */}
                <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">
                    <h4 className="text-center mb-4">Signup</h4>
                    <div className="mb-3">
                        <input
                            name="name"
                            className="form-control"
                            placeholder="Name"
                            onChange={handleChange}
                            required
                        />
                    </div>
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
                            name="mobile"
                            type="text"
                            className="form-control"
                            placeholder="Mobile"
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
                        <button type="submit" className="btn btn-primary">Signup</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Signup;
