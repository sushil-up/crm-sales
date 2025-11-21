import ApiClient from "./apiBase";
const usersServie = {

  // for all users :-
  getAllUsers: (page, pageSize) => {
    return ApiClient.get(`user/getAll?start=${page}&length=${pageSize}'`);
  },


  // for updating user :-
  updateuser: (id, data) => {
    return ApiClient.put(`user/update?id=${id}`, data);
  },

  // for deleting user:-

  deleteuser: (id) => {
    const user = ApiClient.delete(`user/delete?id=${id}`);
    return user;
  },

  // getting user by id :-
  getUserById: (id) => {
    const user = ApiClient.get(`user/getById?id=${id}`);
    return user;
  },

 
};

export default usersServie;
