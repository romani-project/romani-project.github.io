import {StrapiConsts} from "./strapiConsts.ts";
import {IsEmpty} from "../utils/isEmpty.ts";

export const ExtractContenBlock = (item) => {
    if (!item.attributes) {
        throw new Error('Invalid data structure');
    }

    const { TextTitle, TextDescription, TextDescriptipn, TextPDF } = item.attributes;

    const correctedTextDescription = TextDescription || TextDescriptipn;

    const pdfUrl = TextPDF && TextPDF.data && TextPDF.data.length > 0
        ? TextPDF.data[0].attributes.url
        : null;

    return {
        TextTitle,
        TextDescription: correctedTextDescription,
        pdfUrl: pdfUrl ? `${StrapiConsts.Url}${pdfUrl}` : null,
    };
}

export const ExtractRomaHistory = (item) => {
    if (!item.attributes) {
        throw new Error('Invalid data structure');
    }


}