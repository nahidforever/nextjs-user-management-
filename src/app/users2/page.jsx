import UsersList from "@/components/UsersList";
import React, { Suspense } from "react";

const getUsers = async () => {
  const res = await fetch("http://localhost:8000/users");
  return res.json();
};

const Users2page = () => {
  const usersPromise = getUsers();
  return (
    <div>
      <Suspense fallback={<h2>Loading</h2>}>
        <UsersList usersPromise={usersPromise}></UsersList>
      </Suspense>
    </div>
  );
};

export default Users2page;
