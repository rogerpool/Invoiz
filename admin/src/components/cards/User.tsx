
import axios from "axios"
import { useReducer, useState } from "react"
import Link from "next/link"
import styles from '../../styles/Home.module.scss'
import { ActivateUser, Eye, ThreeDots, UserBlacklit } from "../ui/Svgs"
import Button from "../ui/Button"
import { toast } from "react-toastify"


const User = ({user}: any) => {
    const baseUrl = process.env.NEXT_PUBLIC_BASEURL
    const [show, setShow] = useState(false)
    const [userStatus, setStatus] = useState(user.active)
    const editStatus = () => {
        setShow(!show)
    }
    const onChangeStatus = (value: boolean) => {
        console.log("alue", value)
        setStatus(value)
        
        axios.patch(`http://192.168.111.153:9999/api/user/active/${user._id}`,
            {
                userStatus: value,
        })

        toast.success("User status updated", {
            onClose: () => {
                setShow(false); 
            },
        })
        
    }
    return (
        <tr className={`${styles.table__row} ${styles.table__row_mobile}`}>
            <td className={styles.table__data}>{user.user_name}</td>
            <td className={styles.table__data}>{user.user_id}</td>
            <td className={styles.table__data}>{user.user_email}</td>
            <td className={styles.table__data}>{user.user_mobile}</td>
            <td className={styles.table__data}>{user.createdAt.split('T')[0]}</td>
            <td className={styles.table__data}>{user.lastLogin.split('T')[0]}</td>
            <td  style={{ display: "flex", alignItems:"center" , gap: "5px", justifyContent: "space-between", position: "relative"}} className={styles.table__data}>
               
               <p className={styles.table__data_status} style={{backgroundColor: userStatus === true ? "#39cd6317" : userStatus === false ? "#e9b30021": userStatus === false ? "#545f7d17" : "#e4033b23", color:userStatus === true ? "green" : userStatus === false ? "#E9B200": userStatus === false ? "#545F7D" : "#E4033B"}}>{userStatus ? "Active" : "Inactive"} </p> 
                {
                <td>
                        {
                            show && <div className={styles.table__options} style={{
                                position: "absolute", top: "10px"
                            }}>

                                <Link className={styles.options__link} href={`/user/${user.id}`}><Eye /> View Subscriptions</Link>
                                <button className={styles.options__button} onClick={(() => onChangeStatus(userStatus === true ? false : true))}><ActivateUser /> {userStatus === true ? "Inactive" : "Active"}</button>
                            </div>
                        }
                        <Button className={styles.table__row_button} onClick={editStatus} icon={<ThreeDots />} />
                    </td>
                }
            </td>
        </tr>
    );
}

export default User;