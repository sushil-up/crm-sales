"use client";
// Import necessary libraries
import "@/styles/globals.css";
import { usePathname } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Provider from "@/components/Provider";
import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import CssBaseline from "@mui/material/CssBaseline";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import LayoutHeader from "./layoutHeader";
import Link from "next/link";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SideMenuBar from "@/components/SideMenuBar";
import { CleaningServices } from "@mui/icons-material";
import useMediaQuery from '@mui/material/useMediaQuery';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const drawerWidth = 260;
const RootLayout = ({ children }) => {
  const [sidebar, setSidebar] = React.useState(true)
  const matches = useMediaQuery('(min-width:1024px)');

  const ToggleButton = (value) => {
    setSidebar(value)
  }

  React.useEffect(() => {
    if (matches !== true) {
      ToggleButton(false)
    }else{
      ToggleButton(true)

    }

  }, [matches])




  // To geting current path:-
  const pathName = usePathname();
  return (
    <html lang="en">
      <body>
        <Provider>
          <div className="main">
            <div className="gradient" />
          </div>
          <ToastContainer />

          {pathName === "/auth/signin" ? (
            { ...children }
          ) : (
            <main className="app !p-0 max-width-full bg-slate-100 crm-main">
              <Box sx={{ display: "flex" }} className="w-full">
                <CssBaseline />
                <AppBar
                  position="fixed"
                  sx={{
                    width: `calc(100% - ${drawerWidth}px)`,
                    ml: `${drawerWidth}px`,
                  }}
                  className="!bg-white"
                >
                  <Toolbar>
                    <Nav />
                  </Toolbar>
                </AppBar>


                {matches == false ? (<div className="mobile-toggle fixed z-50 flex w-52 bg-white gap-4"> <Link
                  href="/"
                  className="flex  gap-2 flex-start pb-3 pt-3 pl-4 bg-white"
                >
                  <img
                    src="https://acewebx.com/wp-content/uploads/2023/12/logo-slogan.png"
                    alt="logo"
                    width={115}
                    height={115}
                    className="object-contain"
                  />
                </Link><button className="text-red" onClick={sidebar === true ? (() => ToggleButton(false)) : () => ToggleButton(true)} > {sidebar === true ? <CloseIcon/> : <MenuIcon/>} </button> </div>) : ""}
                {sidebar === false ? "" : (<Drawer
                  className="sidebar-accordion   "
                  sx={{
                    display: "block",
                    width: drawerWidth,
                    flexShrink: 0,
                    "& .MuiDrawer-paper": {
                      width: drawerWidth,
                      boxSizing: "border-box",

                    },
                  }}
                  variant="permanent"
                  anchor="left"
                >
                  <Link
                    href="/"
                    className="flex  gap-2 flex-start pb-3 pt-3 pl-4 bg-white"
                  >
                    <img
                      src="https://acewebx.com/wp-content/uploads/2023/12/logo-slogan.png"
                      alt="logo"
                      width={115}
                      height={115}
                      className="object-contain"
                    />
                  </Link>

                  <Divider />

                  <Divider />
                  <SideMenuBar />
                </Drawer>)}

                <Box
                  component="main"
                  sx={{
                    flexGrow: 1,
                    bgcolor: "#f9f9f9",
                    p: 3,
                    paddingBottom: "90px",
                    paddingTop: "10px",
                  }}
                >
                  <Toolbar />
                  <Typography
                    variant="h1"
                    component="h1"
                    className="font-semibold text-orange-700 text-4xl"
                  >
                    <LayoutHeader />
                  </Typography>
                  {children}
                </Box>
              </Box>

              <Footer />
            </main>
          )}
        </Provider>
      </body>
    </html>
  );
};

export default RootLayout;
