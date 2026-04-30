import { useMemo, useState } from "react"
import SearchInput from "./components/SearchInput"
import UserList from "./components/UserList"
import { useFetch } from "./hooks/useFetch"
import { getUsers } from "./services/userService"

export default function App() {
  const [search, setSearch] = useState("");

  const {
    data: users,
    loading,
    error,
  } = useFetch(getUsers);

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  if (loading) {
    return <p>Loading users...</p>;
  }
  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <h1>Users</h1>
      <SearchInput value={search} onChange={setSearch} />
      <UserList users={filteredUsers} />
    </div>
  );
}
