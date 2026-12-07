
import API from "../services/api";

const employeeService = {
  getAll: async () => {
    const response = await API.get("/employees");
    return response.data;
  },

  getMe: async () => {
    const response = await API.get("/employees/me");
    return response.data;
  },

  create: async (employeeData) => {
    const response = await API.post("/employees", employeeData);
    return response.data;
  },

  update: async (id, employeeData) => {
    const response = await API.put(`/employees/${id}`, employeeData);
    return response.data;
  },

  remove: async (id) => {
    const response = await API.delete(`/employees/${id}`);
    return response.data;
  }
};

export default employeeService;
