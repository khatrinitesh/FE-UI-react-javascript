import { useEffect, useState } from "react";

const ApiService1 = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`sorry something went wrong ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  });

  if (loading) return <p>Loading users....</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <div>
      {users.map((user) => {
        return (
          <div key={user.id}>
            <h3>
              {user.name} - {user.email}
            </h3>
          </div>
        );
      })}
    </div>
  );
};

export default ApiService1;
