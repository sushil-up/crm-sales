"use client";

import { useEffect, useState } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { errorMsg, successMsg } from "@/app/toster-msg/msg";
import Loader from "../Loader";

// export default
function LoginForm() {
  const {data : session}= useSession()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [loader, setLoader] = useState(true);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoader(false);
    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      setLoader(true);

      if (res.error) {
        return errorMsg("Invalid Credentials");
      }
      successMsg("Login successfully");
      router.replace("/bids/allbids");
    } catch (error) {
      errorMsg(error);
    }
  };


// To rederect user back on the all bids in user in not sign out :-
useEffect(()=>{
if(session && session.user.accessToken){
  router.push("/bids/allbids")
}else{
  router.push("/auth/signin")
}
},[session])

  return (
    <>
      <div className="grid place-items-center h-screen">
        <div className="shadow-xl border border-slate-200 flex rounded-3xl bg-white overflow-hidden login-main-container">
          <div className="w-1/2 image">
            <img src="https://acewebx.com/wp-content/uploads/2023/12/login.jpg" />
          </div>
          <div className="p-7 border-red-600 bg-gray-200 login-form w-1/2">
            <h1 className="font-bold my-6 text-4xl">Login</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              <label>Email Address</label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                type="text"
                placeholder="Email"
                className="p-2 focus:outline-none shadow-inner rounded-md mb-4"
              />
              <label>Password</label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Password"
                className="p-2 focus:outline-none shadow-inner rounded-md mb-4"
              />
              {loader ? (
                <button className="bg-red-600 text-white font-bold cursor-pointer px-6 py-2 rounded-md">
                  Login
                </button>
              ) : (
                <div style={{margin:"auto"}}>
                  {" "}
                  <Loader />{" "}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default dynamic(() => Promise.resolve(LoginForm), { ssr: false });
