import { UserContext } from "../Context";

const UserProvider = ({ children }) => {
    const username = "Sumit";

    return (
        <UserContext.Provider value={{ username }}>
            {children}
        </UserContext.Provider>
    );
};

export default UserProvider;