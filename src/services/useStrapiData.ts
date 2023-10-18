import {useState, useEffect} from 'react';
import {fetchData} from './strapiService.ts';
import {EndpointTypes} from './strapiConsts.ts';

const useStrapiData = (endpointType: EndpointTypes) => {
    const [data, setData] = useState<null | any[]>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<null | Error>(null);

    useEffect(() => {
        const getData = async () => {
            setIsLoading(true);
            try {
                const response = await fetchData(endpointType);
                setData(response);
            } catch (error) {
                setError(error);
            } finally {
                setIsLoading(false);
            }
        };

        getData();
    }, [endpointType]);

    return {data, isLoading, error};
};

export default useStrapiData;
