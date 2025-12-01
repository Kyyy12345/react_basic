import { useEffect, useState } from "react";
import axios from "axios";
import "./style.css";

function Axios01() {
    const [users, setUsers] = useState([]);
    const [refetch, setRefetch] = useState(true);

    useEffect(() => {
        if(refetch) {
            axios.get("http://192.168.2.101:8080/users")
            .then(a => {
                console.log(a.data[0].username);
                
            });
        }
    }, [refetch]);

    
    return <>
        <table>
            <thead>
                <tr>
                    <td></td>
                    <td></td>
                    <td></td>
                </tr>
            </thead>
            <tbody>
                {
                    
                }
            </tbody>
        </table>
    </>
}

export default Axios01;