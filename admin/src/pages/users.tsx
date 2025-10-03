
import { useState, useEffect } from "react";
import axios from "axios";
import User from "@/components/cards/User";

const Users = () => {
    const [users, setUsers] = useState([])
    useEffect(() => {
        const getUsers = async () => {
            try {
                const res = await axios.get(`${process.env.NEXT_PUBLIC_BASEURL}/user/all`);
                setUsers(res.data);
                console.log("--------", res.data)
            } catch (error) {
                console.error(error);
            }
        };
        getUsers();
    }, []);

    return (
        <>
            <h1>Gett all users</h1>
            <div style={{display: "flex", justifyContent: "center", alignItems: "center", height: "100vh"}}>
                <table >
                    <thead>
                        <tr>
                            <th>Username</th>
                            <th>userID</th>
                            <th>UserEmail</th>
                            <th>Moblie Phone</th>
                            <th>Register</th>
                            <th>Last Login</th>
                            <th>Active</th>
                        </tr>
                    </thead>
                    <tbody>

                        {users.map((user: any, index: any) => {
                            return (
                                <User key={index} user={user} />
                            )
                        })}


                    </tbody>
                </table>
            </div>
            
        </>
    );
}

export default Users;