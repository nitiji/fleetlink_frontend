import axios from 'axios';

export function getApi(url, params) {
    return axios.get(url, { params })
        .then(res => res.data)
        .catch(err => {
            console.error("GET error:", err);
            throw err;
        });
}

export function postApi(url, data) {
    return axios.post(url, data)
        .then(res => res.data)
        .catch(err => {
            console.error("POST error:", err);
            throw err;
        });
}
export function postApiAuth(url, data) {
    // Get token from localStorage
    const token = localStorage.getItem('authToken');
    // Set headers
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
    // Make request with headers
    return axios.post(url, data, { headers })
        .then(res => res.data)
        .catch(err => {
            console.error("POST error:", err);
            throw err;
        });
}

export function getApiAuth(url, params) {
  const token = localStorage.getItem('authToken');
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };

  return axios
    .get(url, {
      params,   
      headers   
    })
    .then(res => res.data)
    .catch(err => {
      console.error("GET error:", err);
      throw err;
    });
}

