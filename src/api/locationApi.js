// frontend/src/api/locationApi.js
import axios from "axios";

const API_BASE = "http://localhost:8000/location"; // Update if deployed

export const getStates = async () => {
  const res = await axios.get(`${API_BASE}/states`);
  return res.data;
};

export const getDistricts = async (stateId) => {
  const res = await axios.get(`${API_BASE}/districts/${stateId}`);
  return res.data;
};

export const getSubDistricts = async (districtId) => {
  const res = await axios.get(`${API_BASE}/subdistricts/${districtId}`);
  return res.data;
};

export const getVillages = async (subDistrictId) => {
  const res = await axios.get(`${API_BASE}/villages/${subDistrictId}`);
  return res.data;
};

// New: Get lat/lon based on village name
export const getVillageLatLon = async (villageName) => {
  const encodedName = encodeURIComponent(villageName);
  const res = await axios.get(`${API_BASE}/village-latlon/${encodedName}`);
  return res.data;
};
