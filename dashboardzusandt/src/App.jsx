import { useEffect } from "react";
import { useUserStore } from "./store/useUserStore";
import AddUser from "./components/AddUser";

function App() {
  const { users, fetchUsers, loading, deleteUser } = useUserStore();

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>User Dashboard</h1>
      <AddUser />
      

      {users.map((user) => (
        <div key={user.id} style={{ border: "1px solid", margin: "10px" }}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <button onClick={() => deleteUser(user.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;