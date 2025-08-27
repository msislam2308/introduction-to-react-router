// Dynamic Routing
import { useLoaderData, useNavigate } from "react-router-dom";

const UserDetails = () => {
  const user = useLoaderData();
  const navigate = useNavigate();
  const handleGoBack = () => {
    navigate(-1); // back 1 step
  };
  return (
    <div className="text-xl my-10 p-5 border-2 border-gray-300 shadow-xl rounded-xl">
      <h1 className="text-3xl font-bold">User Details for {user.name}</h1>
      <ul className="text-xl m-10 p-5 border-2 border-gray-300 shadow-xl rounded-xl">
        <li>ID: 22034{user.id}</li>
        <li>Email: {user.email}</li>
        <li>Phone: {user.phone}</li>
        <li>Phone: {user.phone}</li>
        <li>
          Address: {user.address.street}, {user.address.city}
        </li>
        <li>Company: {user.company.name}</li>
        <li>Website: {user.website}</li>
        <button
          onClick={handleGoBack}
          className="mt-5 px-4 py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600"
        >
          Go Back
        </button>
      </ul>
    </div>
  );
};

export default UserDetails;
