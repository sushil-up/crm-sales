import ApiClient from "./apiBase";
const LeadServices = {
  // to getting all bids in lead section:-
  getAllLeadsFilter: (page, rowPerPage, filters) => {
    return ApiClient.get(
      `bids/bidLeads?start=${page}&length=${rowPerPage}&portal=${
        filters.portal
      }&status=${filters.status}&userId=${
        filters.userId == undefined  ? "" : filters.userId
      }&startDate=${filters.startDate}&endDate=${filters.endDate}`
    );
  },
};

export default LeadServices;
