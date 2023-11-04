import {getRequest} from "../utils/getRequest.ts";
import {EndpointTypes, StrapiConsts} from './strapiConsts.ts';
import {StrapiQueries} from "./strapiQueries.ts";
import {
    ExtractContenBlock,
    ExtractContentBlockAccordion,
    ExtractDialects,
    ExtractPublicationsBook
} from './strapiDataExtractor.ts'

export const fetchData = async (endpointType: EndpointTypes) => {
    let url = StrapiConsts.Url;
    url = url.concat('/', StrapiConsts.Api);

    let extractor: (item: any) => never;

    switch (endpointType) {
        case EndpointTypes.RomaniLanguageGerman:
            url = url.concat('/', StrapiQueries.LanguageQueryGerman);
            extractor = ExtractContenBlock;
            break;
        case EndpointTypes.RomaniLanguageEnglish:
            url = url.concat('/', StrapiQueries.LanguageQueryEnglish);
            extractor = ExtractContenBlock;
            break;
        case EndpointTypes.RomaniAustriaGerman:
            url = url.concat('/', StrapiQueries.AustriaQueryGerman);
            extractor = ExtractContenBlock;
            break;
        case EndpointTypes.RomaniHistoryGerman:
            url = url.concat('/', StrapiQueries.HistoryQueryGerman);
            extractor = ExtractContentBlockAccordion;
            break;
        case EndpointTypes.RomaniHistoryEnglish:
            url = url.concat('/', StrapiQueries.HistoryQueryEnglish);
            extractor = ExtractContentBlockAccordion;
            break;
        case EndpointTypes.RomaniCultureGerman:
            url = url.concat('/', StrapiQueries.CultureQueryGerman);
            extractor = ExtractContentBlockAccordion;
            break;
        case EndpointTypes.RomanicultureEnglish:
            url = url.concat('/', StrapiQueries.CultureQueryEnglish);
            extractor = ExtractContentBlockAccordion;
            break;
        case EndpointTypes.RomaniPublications:
            url = url.concat('/', StrapiQueries.PublicationsQuery);
            extractor = ExtractPublicationsBook;
            break;
        case EndpointTypes.RomaniDialectsGerman:
            url = url.concat('/', StrapiQueries.DialectsQueryGerman);
            extractor = ExtractDialects;
            break;
        case EndpointTypes.RomaniDialetcsEnglish:
            url = url.concat('/', StrapiQueries.DialectsQueryEnglish);
            extractor = ExtractDialects;
            break;
        default:
            console.error("[ERROR] Invalid EndpointType");
            return;
    }

    console.log(`Fetching data using url: ${url} and extractor: ${extractor}`);

    const response = await getRequest(url);
    const data = response.data;

    if (!data || !Array.isArray(data)) {
        throw new Error('Unexpected response data');
    }

    if (!extractor) {
        throw new Error('No extractor function defined for the provided endpointType');
    }

    return data.map(extractor);
};

