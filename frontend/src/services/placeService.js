
import axios from "axios";

const API_URL = "https://heritage-tourism-website.onrender.com/api/places";

const getAuthConfig = () => {
  const token = sessionStorage.getItem("adminToken");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const getPlaces = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getPlaceById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const addPlace = async (placeData) => {
  const response = await axios.post(
    API_URL,
    placeData,
    getAuthConfig()
  );
  return response.data;
};

export const updatePlace = async (id, placeData) => {
  const response = await axios.put(
    `${API_URL}/${id}`,
    placeData,
    getAuthConfig()
  );
  return response.data;
};

export const deletePlace = async (id) => {
  const response = await axios.delete(
    `${API_URL}/${id}`,
    getAuthConfig()
  );
  return response.data;
};
