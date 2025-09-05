import axios from "axios";

const API = "http://localhost:8000/api";

export const bookRooms = async (guest_name: string, rooms: number) => {
  return axios.post(`${API}/book`, { guest_name, rooms });
};

export const resetBookings = async () => {
  return axios.post(`${API}/reset`);
};

export const generateRandom = async () => {
  return axios.post(`${API}/randomize`);
};
