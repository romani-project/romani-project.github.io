import {StrapiConsts} from "./strapiConsts.ts";
import {IDialect, IDialectText, ILexic, IMaterial} from "../interfaces/IDialect.ts";
import {IPdfData} from "../interfaces/IPdfData.ts";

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


//TODO: Refactor super ugly localization workaround......
export const ExtractDialects = (item) => {
    if (!item.attributes) {
        throw new Error('Invalid data structure');
    }

    if (item.attributes.Dialekt === undefined) {
        const {
            AT,
            ATSize,
            Denomination,
            Dialect,
            Distribution,
            Group,
            Lexic,
            LexicURL,
            Material,
            Text,
            Learning,
            Texts
        } = item.attributes;

        const lexic: ILexic = {
            description: Lexic,
            lexikUrl: LexicURL,
        };

        const text: IDialectText[] = Text.map(textItem => ({
            title: textItem.Title,
            titleInfo: textItem.TitleInfo,
            audioLink: `${StrapiConsts.Url}${textItem.Files.data[0].attributes.url}`,
            transcriptionLink: `${StrapiConsts.Url}${textItem.Files.data[1].attributes.url}`,
            transcriptTranslationLink: `${StrapiConsts.Url}${textItem.Files.data[2].attributes.url}`
        }));

        const materials: IMaterial[] = Material.map(materialItem => ({
            pdfName: materialItem.Title,
            pdfLink: `${StrapiConsts.Url}${materialItem.Files.data[0].attributes.url}`
        }));


        const result: IDialect = {
            AT: AT,
            ATSize: ATSize,
            dialect: Dialect,
            denomination: Denomination,
            group: Group,
            distribution: Distribution,
            lexic: lexic,
            text: text,
            learning: Learning,
            texts: Texts,
            materials: materials
        };

        console.log(result)
        return result;

    } else {
        const {
            AT,
            ATAnzahl,
            Bezeichnung,
            Dialekt,
            Verbreitung,
            Gruppe,
            Lexik,
            LexikURL,
            Material,
            Text,
            Lernen,
            Texte
        } = item.attributes;

        const lexic: ILexic = {
            description: Lexik,
            lexikUrl: LexikURL,
        };

        console.log(Text)
        const text: IDialectText[] = Text.map(textItem => ({
            title: textItem.Title,
            titleInfo: textItem.TitleInfo,
            audioLink: `${StrapiConsts.Url}${textItem.Files.data[0]?.attributes.url}`,
            transcriptionLink: `${StrapiConsts.Url}${textItem.Files.data[1]?.attributes.url}`,
            transcriptTranslationLink: `${StrapiConsts.Url}${textItem.Files.data[2]?.attributes.url}`
        }));

        const materials: IMaterial[] = Material.map(materialItem => ({
            pdfName: materialItem.Title,
            pdfLink: `${StrapiConsts.Url}${materialItem.Files.data[0].attributes.url}`
        }));


        const result: IDialect = {
            AT: AT,
            ATSize: ATAnzahl,
            dialect: Dialekt,
            denomination: Bezeichnung,
            group: Gruppe,
            distribution: Verbreitung,
            lexic: lexic,
            text: text,
            learning: Lernen,
            texts: Texte,
            materials: materials
        };

        console.log(result)
        return result;
    }


}

// TODO: Interface and type definitions do not rly match...
export const ExtractPublicationsBook = (item) => {
    if (!item.attributes) {
        throw new Error('Invalid data structure');
    }

    return item.attributes.Publications.map(item => {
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
