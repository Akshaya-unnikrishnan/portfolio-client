
// import axios from 'axios';

// const API = axios.create({
//   baseURL: 'https://portfolio-server-5-s249.onrender.com',
//   timeout: 10000
// });

// // Fetch personal profile
// export const getProfile = async () => {
//   const response = await API.get('/profile');
//   return response.data[0];
// };

// export default API;

import axios from 'axios';

const API = axios.create({
  baseURL: 'https://portfolio-server-5-s249.onrender.com',
  timeout: 60000
});

// Fetch personal profile
export const getProfile = async () => {
  const response = await API.get('/profile');
  return response.data[0];
};

export default API;

