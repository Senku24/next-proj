
import axios from "axios"

async function getUserData() {
    const response = await axios.get("http://week-13-offline.kirattechnologies.workers.dev/api/v1/user/details");
    return response.data;
}

export default async function UserCard2Page() {
    // const response = await axios.get("http://week-13-offline.kirattechnologies.workers.dev/api/v1/user/details");
    const data = await getUserData();
    return(
        <div>
            {data.name}
        </div>
    )
}