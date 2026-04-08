function UserItem({user, onClick, isActive}) {

    console.log("render item", user.name);

  return (
    <li
        className={isActive ? "active" : ""}
        onClick={() => onClick(user)}
        style={{cursor:"pointer"}}
    >
        {user.name}
    </li>
  )
}

export default  React.memo(UserItem)