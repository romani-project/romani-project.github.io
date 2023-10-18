import axios from "axios";

export const getRequest = async (url) => {
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error(`An error occurred while fetching data: ${error.message}`);
        throw error;
    }
};