import { Link, useLoaderData } from "react-router-dom";

const Posts = () => {
  const post = useLoaderData();

  return (
    <div>
      <h1 className="text-3xl font-bold">Total Posts = {post.length}</h1>
      {post.map((post) => (
        <ul
          key={post.id}
          className="text-xl my-10 p-10 border-2 border-gray-300 shadow-xl rounded-xl"
        >
          <li className="font-extrabold">Title: {post.title}</li>
          <Link
            className="text-blue-500 hover:underline font-bold m-5"
            to={`/posts/${post.id}`}
          >
            View Details
          </Link>
        </ul>
      ))}
    </div>
  );
};

export default Posts;
