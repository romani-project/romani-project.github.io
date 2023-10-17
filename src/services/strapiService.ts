import axios from 'axios';
import {StrapiConsts} from "./strapiConsts.ts";

const endpoints = {
    ,
    // ... other endpoints
};

const getRequest = async (url) => {
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error(`An error occurred while fetching data: ${error.message}`);
        throw error;
    }
};

// Function to extract desired data from response
const extractData = (item) => {
    if (!item.attributes) {
        throw new Error('Invalid data structure');
    }

    const { TextTitle, TextDescription, TextPDF } = item.attributes;
    const textPdfUrl = TextPDF.data[0].attributes.url;

    console.log('---------------------------------------------')
    const pdfUrl = TextPDF && TextPDF.data && TextPDF.data.length > 0
        ? TextPDF.data[0].attributes.url
        : null;

    return {
        TextTitle,
        TextDescription,
        pdfUrl: pdfUrl ? `${StrapiConsts.ApiUrl}${pdfUrl}` : null,
    };
};

export const fetchData = async () => {


    const url = `${API_URL}/${endpoints.romaniSprache}`;
    console.log(url);

    const response = await getRequest(url);
    const data = response.data;


    if (!data || !Array.isArray(data)) {
        throw new Error('Unexpected response data');
    }


    return data.map(extractData);
};

