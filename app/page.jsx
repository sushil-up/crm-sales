"use client"

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const Home = () => {
  const router= useRouter()
  const {data : session}= useSession()
  if(session){
    router.push("/bids/allbids")
  }
  return (
    <>
      <section className="w-full flex-center flex-col">
        <h1 className="head_text text-center">
          Welcome To Your Daily
          <br className="max-md:hidden" />
          <span className="orange_gradient text-center">
            {" "}
            CRM Sales Reporting Hub.{" "}
          </span>
        </h1>
       
      </section>
    </>
  );
};

export default Home;
// Reff: https://github.com/Godsont/auth-with-credentials/tree/main
