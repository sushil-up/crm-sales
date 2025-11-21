import ApiClient from "./apiBase";
const NotesService = {
  // to getting all notes:-
  getAllNotes: (start, length) => {
    return ApiClient.get(`notes/getAll?start=${start}&length=${length}`);
  },

  // to add new note :-
  addNotes: (data) => {
    return ApiClient.post("/notes/add", data);
  },

  // to update notes;-
  updateNotes: (id, data) => {
    return ApiClient.put(`/notes/update?id=${id}`, data);
  },

  // to get all notes by id :-
  getNotesById: (id) => {
    return ApiClient.get(`notes/notesById?id=${id}`);
  },

  // to delete notes ;-
  deleteNotesById: (id) => {
    return ApiClient.delete(`/notes/delete?id=${id}`);
  },

  // to getting notes by bid id:-
  
  bidByNotes: (id) => {
    const notes = ApiClient.get(`notes/notesByBid?id=${id}`);
    return notes;
  },


// to getting commentes bid :-
  getAllbidByUserComments: (
    page ,
    rowsPerPage ,
    filters
  ) => {
    return ApiClient.get(
      `bids/commentedBids?start=${page}&length=${rowsPerPage}&portal=${filters.portal}&startDate=${filters.startDate}&endDate=${filters.endDate}&userId=${filters.userId}`
    );
  },
};

export default NotesService;