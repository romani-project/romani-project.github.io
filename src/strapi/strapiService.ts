import {getRequest} from "../utils/getRequest.ts";
import {EndpointTypes} from './strapiConsts.ts';
import {StrapiQueries} from "./strapiQueries.ts";
import {ExtractContenBlock} from './strapiDataExtractor.ts'
import {StrapiConsts} from "./strapiConsts.ts";

export const fetchData = async (endpointType: EndpointTypes) => {
    let url = StrapiConsts.Url;
    url = url.concat('/', StrapiConsts.Api);

    let extractor: (item: any) => never;

    switch (endpointType) {
        case EndpointTypes.RomaniLanguageGerman:
            url = url.concat('/', StrapiQueries.romaLanguageQueryGerman);
            extractor = ExtractContenBlock;
            break;
        case EndpointTypes.RomaniLanguageEnglish:
            url = url.concat('/', StrapiQueries.romaLanguageQueryEnglish);
            extractor = ExtractContenBlock;
            break;
        case EndpointTypes.RomaniAustriaGerman:
            url = url.concat('/', StrapiQueries.romaAustriaQueryGerman);
            extractor = ExtractContenBlock;
            break;
        case EndpointTypes.RomaniHistoryGerman:
            url = url.concat('/', StrapiQueries.romaHistoryQueryGerman);
            extractor = ExtractContenBlock;
            break;
        default:
            console.warn("Invalid EndpointType");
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

