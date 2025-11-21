import ApiClient from "./apiBase";
const BidService = {
  // For getting a bids :-
  getAllBids: (
    start,
    length,
    portal,
    title,
    bidId,
    userId,
    startDate,
    endDate
  ) => {
    return ApiClient.get(
      `bids/getAll?start=${start}&length=${length}&portal=${portal}&title=${title}&bidId=${bidId}&userId=${userId}&startDate=${startDate}&endDate=${endDate}`
    );
  },

  getAllBidsByFilters: (page, rowperpage, filters) => {
    return ApiClient.get(
      `bids/getAll?start=${page}&length=${rowperpage}&portal=${filters.portal}&title=${filters.title}&bidId=${filters.bidId}&userId=${filters.userId}&startDate=${filters.startDate}&endDate=${filters.endDate}`
    );
  },

  // For add new bid :-
  addBids: (data) => {
    return ApiClient.post("/bids/add", data);
  },

  // for bid update :-
  updateBids: (id, data) => {
    return ApiClient.put(`/bids/update?id=${id}`, data);
  },

  // to getting bid by id:-
  getBidsById: (id) => {
    return ApiClient.get(`bids/bidBYId?id=${id}`);
  },

  // to showe wich one bid is already seen :-
  forBidsRead: (data) => {
    return ApiClient.put(`bids/bidRead`, data);
  },

  // to getting job titles;-
  jobTitleSelect: () => {
    return ApiClient.get(`bids/allBidsLabel`);
  },

  // to use for dailly reports:-
  togetFilterDataByBids: (filterData) => {
    return ApiClient.get(
      `/user/bidByUser?startDate=${filterData.startDate}&endDate=${
        filterData.endDate
      }&userId=${filterData.userId}&status=${
        filterData.status === "All" || filterData.status === null
          ? ""
          : filterData.status
      }`
    );
  },

  // to getting data in deshboard module :-
  getBidsDeshbord: (filterData) => {
    return ApiClient.get(
      `/bids/dashboard?userId=${filterData.userId}&startDate=${filterData.startDate}&endDate=${filterData.endDate}`
    );
  },
};

export default BidService;
