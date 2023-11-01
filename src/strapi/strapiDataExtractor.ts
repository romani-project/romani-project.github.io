import {StrapiConsts} from "./strapiConsts.ts";

export const ExtractContenBlock = (item) => {
    if (!item.attributes) {
        throw new Error('Invalid data structure');
    }

    const {TextTitle, TextDescription, TextDescriptipn, TextPDF} = item.attributes;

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

export const ExtractPublicationsBook = (item) => {
    if (!item.attributes) {
        throw new Error('Invalid data structure');
    }

    let x = item.attributes.Publications.map(item => {
        const Author = item.Author || item.Authors;  // Fallback to item.Authors if item.Author is falsy
        const Title = item.Title;
        const Year = item.Year;
        const Place = item.Place;
        const Publisher = item.Publisher;
        const URL = item.URL;
        const AnthologyJournal = item.AnthologyJournal;
        const Pages = item.Pages;

        let pdfLinks = [];
        if (item.PDF && item.PDF.data) {
            pdfLinks = item.PDF.data.map(pdfItem => {
                if (pdfItem.attributes && pdfItem.attributes.url) {
                    return `${StrapiConsts.Url}${pdfItem.attributes.url}`; // Adding base URL to each PDF URL
                }
                return null;
            }).filter(url => url != null);
        }
        return {
            Author,
            Title,
            Year,
            Place,
            Publisher,
            URL,
            Pages,
            AnthologyJournal,
            PdfLinks: pdfLinks
        };
    })

    console.log(x);
    return x;
};


export const ExtractContentBlockAccordion = (item) => {
    if (!item.attributes) {
        throw new Error('Invalid data structure');
    }

    // Extracting Title and Description
    const {TextTitle, TextDescription} = item.attributes;

    // Initialize an empty array for all PDFs
    let allPdfs = [];

    // Check and add TextPDF URL if available
    if (item.attributes.TextPDF?.data?.[0]?.attributes) {
        const textPdfAttributes = item.attributes.TextPDF.data[0].attributes;
        allPdfs.push({
            name: textPdfAttributes.name,
            link: `${StrapiConsts.Url}${textPdfAttributes.url}`
        });
    }

    // Extract PDF data from Documents array, filtering out any null or undefined PDF data
    const documentPdfs = item.attributes.Documents
        .map(doc => {
            const pdfAttributes = doc.PDF.data?.attributes;
            if (pdfAttributes) {
                return {
                    name: pdfAttributes.name,
                    link: `${StrapiConsts.Url}${pdfAttributes.url}`
                };
            }
            return null;
        })
        .filter(pdf => pdf); // Ensure only valid objects are included

    // Combine both TextPDF and Document PDFs
    allPdfs = [...allPdfs, ...documentPdfs];

    // Returning the extracted data
    return {
        Title: TextTitle,
        Info: TextDescription,
        PdfData: allPdfs
    };
};
