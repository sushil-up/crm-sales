const StaticOptions = {
  // static data for filter use :-
  usersOptions: [
    { value: "All", label: "All" },
    { value: 1, label: "Pawan" },
    { value: 2, label: "Pankaj" },
    { value: 3, label: "Sushil" },
  ],

  //  portal options for filter use
  portalOptions: [
    { value: "All", label: "All" },
    { value: "Upwork", label: "Upwork" },
    { value: "Guru", label: "Guru" },
    { value: "Freelancer", label: "Freelancer" },
  ],

  // Optional filter use :-
  OptionalFilter: [
    { value: "BidId", label: "BidId" },
    { value: "JobTitle", label: "JobTitle" },
  ],

  // static data for filter use :-
  statusOptions: [
    { value: "All", label: "All" },
    { value: "Interview", label: "Interview" },
    { value: "Hire", label: "Hire" },
    { value: "Reject", label: "Reject" },
  ],
  // for bid add ;-
  statusOptionsForAdd: [
    { value: "New", label: "New" },
    { value: "Interview", label: "Interview" },
    { value: "Hire", label: "Hire" },
    { value: "Reject", label: "Reject" },
  ],

  slackids: [
    { userId: "1", toUserId: "U013NKBDF98" }, // Pawan
    { userId: "2", toUserId: "U064FNLREBT" }, // Pankaj
    { userId: "3", toUserId: "U014188KXND" }, // Sushil
  ],
};

export default StaticOptions;
