import {useState, useEffect} from 'react';
import { StrapiConsts} from './strapiConsts.ts';
import {getRequest} from "../utils/getRequest.ts";

type ExtractorFunction = (item: any) => any;
type Query = string;
export const useStrapiDataWithQuery = (query: Query, extractor: ExtractorFunction) => {

    const [data, setData] = useState<null | any[]>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<null | Error>(null);

    useEffect(() => {
        const getData = async () => {
            setIsLoading(true);
            try {
                const url = `${StrapiConsts.Url}/${StrapiConsts.Api}/${query}`;
                console.log(url);
                const response = await getRequest(url);
                const extractedData = response.data.map(extractor);
                setData(extractedData);
            } catch (error) {
                console.log(error)
                setError(error);
            } finally {
                setIsLoading(false);
            }
        };

        getData();
    }, [query, extractor]);

    return { data, isLoading, error };
};

