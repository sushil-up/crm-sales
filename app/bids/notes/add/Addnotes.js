"use client";
// Import necessary libraries
import axios from "axios";
import { useForm } from "react-hook-form";
import Box from "@mui/material/Box";
import { useSession } from "next-auth/react";
import { Grid } from "@mui/material";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import LayoutHeader from "@/app/layoutHeader";
import { useEffect, useState } from "react";
import { errorMsg, successMsg } from "@/app/toster-msg/msg";
import FormTextarea from "@/components/share/forminputs/FormTextarea";
import NotesService from "@/services/notesServices";
import DeleteModal from "@/models/DeleteModal";
import { yupResolver } from "@hookform/resolvers/yup";
import { NotesValidation } from "./vadlidation/NotesValidation";
import Link from "next/link";
import { Textarea } from "@mui/joy";
import StaticOptions from "@/components/staticoptions/StaticOptions";
import NotesTable from "./table/NotesTable";

// Component for adding a new hourlogs:-
function AddNotes({ bidsId, handleClose, open, coverLetterData, allBidsData }) {
  const bid_id = bidsId; // Bids id Getting from props:-

  // User Details Getting from sessinon:-
  const { data: session } = useSession();
  const user_id = session?.user?.id;
  const userName = session?.user?.userName;
  const bidTitle = allBidsData?.job_title;
  const bidownerId = allBidsData?.user_id;

  // State variables initialization :-
  const [notesData, setNotesData] = useState([]); // all bids stored in this state
  const [deleteOpenModal, setDeleteOpenModal] = useState(false); // Delete Modal open state
  const [editValue, setEditValue] = useState(null); // Storing Bids id:-
  const [deleteValue, setDeleteValue] = useState(""); // Storing Notes delete Id:-

  // Function to Bids close the modal
  const deleteHandleModalClose = () => {
    setDeleteOpenModal(false);
  };
  // Form control initialization using react-hook-form
  const defaultValues = { description: "" };

  const {
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(NotesValidation),
  });

  const userTag = "gdgfdg"; // Static UserTage Name :-

  // Handle form submission
  const onSubmit = async (data) => {
    // Send the notification to Slack
    if (bidownerId === user_id) {
      const toUserId = "U013NKBDF98";
      const bidId = bid_id;
      const postedBy = userName;
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_BASE_URL}/user/sendSlackNotification`,
          { toUserId, bidId, bidTitle, postedBy }
        );
      } catch (error) {
        console.log(error);
      }
    } else {
      const postedta = StaticOptions?.slackids.find(
        (user) => user.userId == bidownerId
      );
      const toUserId = postedta?.toUserId;
      const postedBy = userName;
      const bidId = bid_id;
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_BASE_URL}/user/sendSlackNotification`,
          { toUserId, bidId, bidTitle, postedBy }
        );
      } catch (error) {
        errorMsg(error?.message);
        console.log(error);
      }
    }

    // post message in to table :-
    try {
      // add notes:-
      if (editValue === null) {
        const description = data?.description;
        const newData = {
          ...data,
          description,
          user_id,
          bid_id,
          user_tag: userTag,
        };
        const notesDataa = await NotesService.addNotes(newData); // Add notes
        successMsg(notesDataa?.message);
      } else {
        const newData = {
          ...data,
          user_id,
          bid_id,
          user_tag: userTag,
        };
        try {
          await NotesService.updateNotes(editValue, newData); // update notes:-
          successMsg("Note updated successfully");
        } catch (error) {
          errorMsg(error?.message);
        }
      }
    } catch (err) {
      console.log("err", err);
      errorMsg(err?.message);
    }
    reset({ description: "" }); // reset field
    getNotesByBids();
    setEditValue(null); // value set for editvalue state null
  };

  // get data by notes id:-
  const dataGetById = async () => {
    try {
      const dataGeting = await NotesService.getNotesById(editValue);
      reset(dataGeting.data);
    } catch (error) {
      errorMsg(error?.message);
    }
  };

  // get notes data by Bidsid :-
  const getNotesByBids = async () => {
    try {
      const notes = await NotesService.bidByNotes(bid_id);
      setNotesData(notes.data);
    } catch (error) {
      errorMsg(error?.message);
      setNotesData([]);
    }
  };

  // Function for delete functionality
  const onDelete = async () => {
    try {
      const result = await NotesService.deleteNotesById(deleteValue);
      deleteHandleModalClose();
      successMsg(result.message);
      setDeleteOpenModal(false);
    } catch (error) {
      errorMsg(error?.response?.data?.message);
    }
    getNotesByBids(); //recall the Get Notes by bids Api :
  };

  // this function is for the delete and model open functionality:-
  const clickDelete = (id) => {
    setDeleteValue(id);
    setDeleteOpenModal(true);
  };

  // this function is for the update and model open functionality:-
  const editNotesFunction = (id) => {
    setEditValue(id);
  };

  // to get all Notes by Bids Id:-
  useEffect(() => {
    if (bid_id != null) {
      getNotesByBids();
    }
  }, [open]);

  // Get Notes data in Test Field by defalut:-
  useEffect(() => {
    if (editValue !== null) {
      dataGetById();
    }
  }, [editValue]);

  // reset the form :-
  useEffect(() => {
    reset();
  }, [handleClose]);

  return (
    <>
      <LayoutHeader pageTitle=" Notes" />
      <>
        {/* To seening cover letter :- */}
        <Textarea
          style={{ color: "black" }}
          defaultValue={coverLetterData}
          minRows={20}
          maxRows={10}
          readOnly={true}
        />
        {/* TimeLine is use for showing messeges in better form */}
        <NotesTable
          clickDelete={clickDelete}
          editNotesFunction={editNotesFunction}
          notesData={notesData}
        />
      </>
      {/* Notes add form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex justify-center mt-10 add-notes"
      >
        <Box className="w-full user-from-container">
          <Grid container spacing={2} className="px-5 flex mb-2">
            <Box
              className=" border-stone-300 pt-4 pb-0 justify-start
         
        width-300 flex flex-row flex-wrap w-full rounded-lg"
            >
              <Grid container className="flex-auto ">
                <Grid item md={12} xs={12} className="pt-4 pb-1 ">
                  <FormControl className="w-full">
                    <FormTextarea
                      label="Add Note"
                      className="shadow-lg  relative w-full resize Notes textarea "
                      control={control}
                      name="description"
                      errors={errors}
                      multiline
                    />
                  </FormControl>
                </Grid>
              </Grid>
              <Grid item md={12} xs={12} className="pt-4 pb-0 flex-auto w-full">
                <Grid container className="flex-auto justify-end">
                  <Link className="pt-2" href="#" onClick={handleClose}>
                    Close
                  </Link>{" "}
                  &nbsp; &nbsp;
                  <Button
                    type="submit"
                    className="bg-orange-700 hover:bg-orange-900 cursor-pointer w-40"
                    variant="contained"
                  >
                    {editValue === null ? "Add Note" : "Update Note"}
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Box>
      </form>

      {/* Delete modal */}
      <DeleteModal
        onDelete={onDelete}
        deleteOpenModal={deleteOpenModal}
        deleteHandleModalClose={deleteHandleModalClose}
      />
    </>
  );
}

export default AddNotes;
