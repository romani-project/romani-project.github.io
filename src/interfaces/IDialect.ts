import {IPdfData} from "./IPdfData.ts";
import {IPublicationBook} from "./IPublicationBook.ts";

export interface IDialectText {
    title: string;
    titleInfo: string;
    audioLink: string;
    transcriptionLink: string;
    transcriptTranslationLink: string;
}

export interface IMaterial {
    pdfName: string;
    pdfLink: string;
}

export interface ILexic {
    description: string;
    lexikUrl: string;
}

export interface IDialect {
    dialect: string;
    denomination: string;
    group: string;
    distribution: string;
    AT: string;
    ATSize: string;
    lexic: ILexic;
    learning: string;
    texts: string;
    text: IDialectText[]
    materials: IMaterial[];
}
