import React, { useCallback, useState} from "react"
import UserItem from "./UserItem";

const UsersList = ({ filteredUsers, onSelect }) => {
    console.log("render UsersList");

    const [selectedId, setSelectedId] = useState(null);
    const handleClick = useCallback((user) => {
        setSelectedId(user.id);
        onSelect(user);
    }, [onSelect]);

  return (
    <ul style={{listStyle:"none"}}>
        {filteredUsers.map(user => (
            <UserItem
                key={user.id}
                user={user}
                isActive={user.id === selectedId}
                onClick={handleClick}
            />
        ))}
    </ul>
  )
};

export default React.memo(UsersList);
