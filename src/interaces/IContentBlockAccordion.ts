interface PdfData {
    [key: string]: {
        name: string;
        link: string;
    };
}

interface ContentBlockAccordionBlocks {
    Title: string;
    Info: string;
    PdfData: PdfData;
}