// useStrapiData.js
import { useState, useEffect } from 'react';
import { fetchData } from './strapiService';

const useStrapiData = (endpoint) => {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getData = async () => {
            setIsLoading(true);
            try {
                const response = await fetchData(endpoint);
                setData(response);
            } catch (error) {
                setError(error);
            } finally {
                setIsLoading(false);
            }
        };

        getData();
    }, [endpoint]);

    return { data, isLoading, error };
};

export default useStrapiData;


// Use like this:
// SomeComponent.js
// import React from 'react';
// import useStrapiData from './useStrapiData';
//
// const SomeComponent = () => {
//     const { data, isLoading, error } = useStrapiData('some-endpoint');
//
//     if (isLoading) return <p>Loading...</p>;
//     if (error) return <p>Error: {error.message}</p>;
//
//     return (
//         <div>
//             {/* Render your data here */}
//     {data && data.map(item => (
//         <div key={item.id}>
//             <h2>{item.title}</h2>
//         {/* other fields */}
//         </div>
//     ))}
//     </div>
// );
// };
//
// export default SomeComponent;
