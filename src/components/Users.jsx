import { useLoaderData } from "react-router-dom";
import { useState } from "react";

const Users = () => {
  const users = useLoaderData();
  const [expandedUser, setExpandedUser] = useState(null);

  const toggleDetails = (id) => {
    // একই user আবার ক্লিক করলে hide হবে
    setExpandedUser(expandedUser === id ? null : id);
  };
  return (
    <div>
      <h1 className="text-3xl font-bold">Total users = {users.length}</h1>
      {users.map((user) => (
        <ul
          key={user.id}
          className="text-2xl my-10 p-10 border-2 border-gray-300 shadow-xl rounded-xl"
        >
          <li className="font-bold">Name: {user.name}</li>
          <li>Username: {user.username}</li>
          <li>ID: 22034{user.id}</li>
          {expandedUser === user.id && (
            <>
              <li>Email: {user.email}</li>
              <li>Phone: {user.phone}</li>
              <li>
                Address: {user.address.street}, {user.address.city}
              </li>
              <li>Company: {user.company.name}</li>
              <li>Website: {user.website}</li>
            </>
          )}
          <button
            onClick={() => toggleDetails(user.id)}
            className={`mt-5 px-4 py-2 text-white rounded-lg ${
              expandedUser === user.id
                ? "bg-yellow-500 hover:bg-red-600"
                : "bg-blue-500 hover:bg-green-600"
            }`}
          >
            {expandedUser === user.id ? "Hide Details" : "Show Details"}
          </button>
        </ul>
      ))}
    </div>
  );
};

export default Users;
