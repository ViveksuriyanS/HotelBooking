import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:9192",
}
)

/* This function add a new room to the database */
export async function addRoom(photo, roomType, roomPrice) {
    const formData = new FormData();
    formData.append("photo", photo);
    formData.append("roomType", roomType);
    formData.append("roomPrice", roomPrice);
    try {
        const response = await api.post("/rooms/add/new-room", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
        if(response.status === 201) {
            console.log("Room added successfully:", response.data);
            return true;
        } else {
            return false;
        }
    } catch (error) {
        console.error("Error adding room:", error);
        throw error;
    }
}

/* This method gets all Room Types from the database */
export async function getRoomTypes() {
    try {
        const response = await api.get("/rooms/room-types");
        return response.data;
    } catch (error) {
        console.error("Error fetching room types:", error);
        throw new Error("Failed to fetch room types");
    }
}