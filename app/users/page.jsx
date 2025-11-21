"use client";
import * as React from "react";
import TableContainer from "@mui/material/TableContainer";
import Paper from "@mui/material/Paper";
import Loading from "@/app/users/loading";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { useEffect, useState } from "react";
import LayoutHeader from "../layoutHeader";
import Tooltip from "@mui/material/Tooltip";

import PriceCheckIcon from "@mui/icons-material/PriceCheck";
import MoneyOffIcon from "@mui/icons-material/MoneyOff";
import GroupIcon from "@mui/icons-material/Group";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";

import {
  Box,
  Button,
  Card,
  Grid,
  Link,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from "@mui/material";
import usersServie from "@/services/users.service";
import { errorMsg, successMsg } from "../toster-msg/msg";
import { useRouter } from "next/navigation";
import DeleteModal from "@/models/DeleteModal";
import { useSession } from "next-auth/react";

function UserTable() {
  // to store api data
  const [users, setUsers] = useState([]);

  const router = useRouter();
  const { data: session } = useSession();
  const userIdAdmin = session?.user?.id;
  useEffect(() => {
    if(userIdAdmin !== undefined){
      if(userIdAdmin !== 1){
        router.push("/bids/allbids")
    }}

    },[])
  // contoles of delete model
  const [open, setOpen] = useState(false);

  // to store user id
  const [userid, setUserid] = useState("");

  //states for pegination :--
  const [userCount, setUserCount] = useState(0);

  const [loading, setLoading] = useState(true);
  // State for Total Rows:---
  const [totalRows, setTotalRows] = useState(0);

  // To control table row
  const [controller, setController] = useState({
    page: 0,
    rowsPerPage: 25,
  });

  // To getting all users data
  const getAllUsers = async () => {
    try {
      const result = await usersServie.getAllUsers(
        controller.page,
        controller.rowsPerPage
      );
      if (result.status === false) {
        router.push("/auth/signin");
      } else {
        setUsers(result.data.users);
        setUserCount(result.data.totalCount);
        setLoading(false);
      }
    } catch (error) {
      errorMsg(error?.response?.message);
      console.error("Error fetching data: ", error);
    }
  };

  //  to handle popup open
  const handleClickOpen = (id) => {
    setOpen(true);
    setUserid(id);
  };

  // handleclose function for delete popup
  const handleClose = () => {
    setOpen(false);
  };

  //  here useEffect is use from randring Api data on brwoser
  useEffect(
    () => {
      getAllUsers();
    },
    [controller],
    []
  );

  // user delete function :--
  const deleteUser = async () => {
    try {
      await usersServie.deleteuser(userid);
      successMsg("user deleted successfully");
      getAllUsers();
    } catch (error) {
      errorMsg(error?.response.data.message);
    }
    handleClose();
  };

  // for next page pagination
  const handlePageChange = (event, newPage) => {
    setController({
      ...controller,
      page: newPage,
    });
  };

  //pagination row handler
  const handleChangeRowsPerPage = (event) => {
    setController({
      ...controller,
      rowsPerPage: parseInt(event.target.value, 10),
      page: 0,
    });
  };

  return (
    <>
      <Box className="flex border-solid border-b border-slate-300 mb-7 items-center">
        <LayoutHeader pageTitle="All Users" />
      </Box>


      <Card className="bg-white shadow-2xl">
        {loading && <Loading />}
        {/* table */}
        <TableContainer  className="scroll-table">
          <Table>
            <TableHead className="hour-tablehead bg-stone-200">
              <TableRow>
                <TableCell className="p-2.5 bg-theme-color text-white">Id</TableCell>
                <TableCell className="p-2.5 bg-theme-color text-white">User Name</TableCell>
                <TableCell className="p-2.5 bg-theme-color text-white">Email</TableCell>

                <TableCell className="p-2.5 bg-theme-color text-white">Phone No.</TableCell>
                <TableCell className="p-2.5 bg-theme-color text-white">Profile Image</TableCell>
                <TableCell className="p-2.5 bg-theme-color text-white">Status</TableCell>

                <TableCell className="p-2.5 bg-theme-color text-white">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users?.map((user, index) => (
                <TableRow key={index}>
                  <TableCell className="p-2.5">
                    {index + 1 + controller.page * controller.rowsPerPage}
                  </TableCell>

                  <TableCell className="p-2.5">{user.full_name}</TableCell>
                  <TableCell className="p-2.5">{user.email}</TableCell>

                  <TableCell className="p-2.5">{user.phone}</TableCell>
                  <TableCell className="p-2.5">
                    {user.profile_image == null ? (
                      "No Image"
                    ) : (
                      <img src={user.profile_image} style={{ width: "50px" }} />
                    )}
                  </TableCell>
                  <TableCell className="p-2.5">{user.status}</TableCell>
                  <TableCell className="p-2.5">
                    <>
                      <Link href={`/users/${user.id}`}>
                        {" "}
                        <Tooltip title="Edit" placement="top">


                        <Button
                          className="text-green-700 bg-green-200 hover:bg-green-300"
                          sx={{ minWidth: "30px" }}
                        >
                          <EditOutlinedIcon className="w-4 h-4" />

                        </Button>
                      </Tooltip>
                    </Link>
                    <Tooltip title="Delete" placement="top">
                      <Button
                        className="text-red-700	bg-red-100 m-2 hover:bg-red-200"
                        sx={{ minWidth: "30px" }}
                        onClick={() => handleClickOpen(user.id)}
                      >
                        <DeleteOutlineIcon className="w-4 h-4  " />

                      </Button></Tooltip>
                    </>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* pagination table */}
        <TablePagination
          className="bg-white"
          component="div"
          onPageChange={handlePageChange}
          page={controller.page}
          count={userCount}
          rowsPerPage={controller.rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>

      {/* Delete model */}
      <TableContainer component={Paper}>
        <DeleteModal
          onDelete={deleteUser}
          deleteOpenModal={open}
          deleteHandleModalClose={handleClose}
        />
      </TableContainer>
    </>
  );
}
export default UserTable;
