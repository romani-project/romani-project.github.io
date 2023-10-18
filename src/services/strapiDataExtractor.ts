import {StrapiConsts} from "./strapiConsts.ts";

export const ExtractRomaniLanguage = (item) => {
    if (!item.attributes) {
        throw new Error('Invalid data structure');
    }

    const {TextTitle, TextDescription, TextPDF} = item.attributes;
    const pdfUrl = TextPDF && TextPDF.data && TextPDF.data.length > 0
        ? TextPDF.data[0].attributes.url
        : null;

    return {
        TextTitle,
        TextDescription,
        pdfUrl: pdfUrl ? `${StrapiConsts.Url}${pdfUrl}` : null,
    };
}