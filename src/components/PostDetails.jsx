import { useLoaderData, useNavigate } from "react-router-dom";

const PostDetails = () => {
  const post = useLoaderData();
  const navigate = useNavigate();
  const handleGoBack = () => {
    navigate(-1); // back 1 step
  };

  return (
    <div className="text-xl my-10 p-10 border-2 border-gray-300 shadow-xl rounded-xl">
      <h2 className="text-2xl font-bold">Title: {post.title}</h2>
      <p>{post.body}</p>
      <button
        onClick={handleGoBack}
        className="mt-5 px-4 py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600"
      >
        Go Back
      </button>
    </div>
  );
};

export default PostDetails;
