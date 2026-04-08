import { useState, useEffect, useMemo, useCallback } from "react"
import UsersList from "./UsersList"
export const UserHub = () => {

    const [ users, setUsers ] = useState([])
    const [ search, setSearch ] = useState("")

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => setUsers(data))
    },[] )

    const filteredUsers = useMemo(() => {
        console.log("filtrando...");
        return users.filter(user => 
            user.name.toLowerCase().includes(search.toLowerCase())
        )
    }, [users, search])

    const handleSelect = useCallback((user) => {
        console.log("Seleccionado:", user.name);
    }, []);

  return (
    <div>
        <h1>USERS</h1>
        <input
        type="text"
        placeholder="Buscar usuario"
        onChange={(e) => setSearch(e.target.value)} />
        <UsersList filteredUsers={filteredUsers} onSelect={handleSelect}/>
    </div>
  )
}
