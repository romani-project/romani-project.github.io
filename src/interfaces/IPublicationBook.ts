import {IPdfData} from "./IPdfData.ts";

export interface IPublicationBook {
    Author: string;
    Title: string;
    Year: string;
    Place: string;
    PublishingHouse: string;
    Url: string;
    PdfData: IPdfData;
}

export interface IPublicationsProps {
    books: IPublicationBook[];
    title: string;
}

export interface IPublicationPaper {
    // TODO>
}