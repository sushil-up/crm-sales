"use client"
import { usePathname } from 'next/navigation';
import React from 'react'
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionSummary from "@mui/material/AccordionSummary";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useSession } from 'next-auth/react';

const active = "accordian-active";
const Accordion = styled((props) => (
    <MuiAccordion disableGutters elevation={0} square {...props} />
  ))(({ theme }) => ({
    border: `1px solid ${theme.palette.divider}`,
    "&:not(:last-child)": {
      borderBottom: 0,
    },
    "&:before": {
      display: "none",
    },
  }));
  
  const AccordionSummary = styled((props) => (
    <MuiAccordionSummary
      expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem" }} />}
      {...props}
    />
  ))(({ theme }) => ({
    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(255, 255, 255, .05)"
        : "rgba(0, 0, 0, .03)",
    flexDirection: "inherit",
    "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
      transform: "rotate(90deg)",
    },
    "& .MuiAccordionSummary-content": {
      marginLeft: theme.spacing(1),
    },
  }));
  
  const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
    padding: theme.spacing(2),
    borderTop: "1px solid rgba(0, 0, 0, .125)",
  }));
function SideMenuBar() {

    const {data : session} = useSession()
    const userIdAdmin = session?.user?.id;

    const pathName = usePathname();
    const [currentPath, setCurrentPath] = React.useState(pathName);
    const [expanded, setExpanded] = React.useState(currentPath);
  
    // handleAccordionChange events for accord elements that have been expanded :-
    const handleAccordionChange = (panel) => (event, newExpanded) => {
      setExpanded(newExpanded ? panel : false);
    };
    // useEffect is used to get current path:-
    React.useEffect(
      () => {
        if (
          currentPath ===
          navDetails.map((item, index) => item.path1 || item.path2)
        ) {
          handleAccordionChange(currentPath);
        }
      },
      [pathName],
      []
    );
  // const Adminidcheck = 
    // the object  is acordion change paths and names:-
  
    const navDetails = userIdAdmin == 1 ? [
      {
        Title: "Dashboard",
        aariaControls: "panel6d-content",
        id: "panel6d-header",
        path1: `/deshbord/userstatus`,
        path3: pathName.includes("lead"),
        children: [
          { Title: "User Status", path: `/deshbord/userstatus` },
        ],
      } ,
      {
        Title: "Users",
        aariaControls: "panel1d-content",
        id: "panel1d-header",
        path1: `/users`,
        path3: pathName.includes("user"),
        children: [
          { Title: "All Users", path: `/users` },
        ],
      } ,
      {
        Title: "Bids",
        aariaControls: "panel2d-content",
        id: "panel2d-header",
        path1: `/bids/add`,
        path2: `/bids/allbids`,
        path3: pathName.includes("bids"),
        path4: "/bids/bidByUser",
  
        children: [
          { Title: " Add Bid", path: `/bids/add` },
          { Title: "  All Bids", path: `/bids/allbids` },
          { Title: "  Comments By User", path: `/bids/bidByUser` },

        ],
      },
  
      {
        Title: "Reporting",
        aariaControls: "panel4d-content",
        id: "panel4d-header",
        path1: `/dailyreporting`,
        children: [{ Title: "Reports", path: `/dailyreporting` }],
      },


      {
        Title: "Leads",
        aariaControls: "panel5d-content",
        id: "panel5d-header",
        path1: `/lead`,
        path3: pathName.includes("lead"),
        children: [
          { Title: "All Leads", path: `/lead` },
        ],
      } ,
     
    ] : [{
      Title: "Bids",
      aariaControls: "panel2d-content",
      id: "panel2d-header",
      path1: `/bids/add`,
      path2: `/bids/allbids`,
      path3: pathName.includes("bids"),
  
      children: [
        { Title: " Add Bid", path: `/bids/add` },
        { Title: "  All Bids", path: `/bids/allbids` },
        
      ],
    },

    {
      Title: "Leads",
      aariaControls: "panel5d-content",
      id: "panel5d-header",
      path1: `/lead`,
      path3: pathName.includes("lead"),
      children: [
        { Title: "All Leads", path: `/lead` },
      ],
    } ,
  ];
  return (
    <>
     {navDetails.map((item, index) => (
                    <Accordion
                      className={
                        pathName === item.path1 ||
                        pathName === item.path2 
                          ? `${active}`
                          : `accordian-title`
                      }
                      key={index}
                      expanded={
                        expanded === item.path1 ||
                        expanded === item.path2 
                       
                      }
                      onChange={
                        handleAccordionChange(item.path1) ||
                        handleAccordionChange(item.path2) 
                      
                      }
                    >
                      <AccordionSummary
                        aria-controls={item.aariaControls}
                        id={item.id}
                      >
                        <Typography className="block p-2 !text-sm">
                          {item.Title}
                        </Typography>
                      </AccordionSummary>
                      {item.children.map((item1, index) => (
                        <AccordionDetails key={index}>
                          <Link
                            href={item1.path}
                            className={
                              pathName == item1.path
                                ? `${active}`
                                : `block p-2 !text-sm`
                            }
                          >
                            <Typography className="ps-8 " fontSize={14}>
                              {item1.Title}{" "}
                            </Typography>
                          </Link>
                        </AccordionDetails>
                      ))}
                    </Accordion>
                  ))}
    </>
  )
}

export default SideMenuBar