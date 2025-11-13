"use client";
function PostCard({ post }) {
  return (
    <div>
      {
        <div>
          <h3>{post.id}.{post.title}</h3>
          <p>{post.body}</p>
          <button onClick={() => alert("Click on!")}>Click</button>
        </div>
      }
    </div>

  );
}

/*
function PostCard({ post }) {
  return (
    <div className="bg-gray-950 p-10">
      {
        <div>
          <Link href={`/posts/${post.id}`}></Link>
          <h3>{post.id}.{post.title}</h3>
          <p>{post.body}</p>
          <button onClick={() => alert("Click on!")}>Click</button>
        </div>
      }
    </div>

  );
}
  */



export default PostCard;