import api from "../api/index.js";

export const UserService = {
  getAll() {
    return api.get("/users");
  },

  getById(id) {
    return api.getById("/users", id);
  },

  create(data) {
    return api.post("/users", data);
  },

  update(id, data) {
    return api.put("/users", id, data);
  },

  patch(id, data) {
    return api.patch("/users", id, data);
  },

  delete(id) {
    return api.delete("/users", id);
  },
};
