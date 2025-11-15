import { useState, useEffect } from "react";

function useLocalStorage(key: string, initialValue: any) {
    
    const [storeValue, setStoreValue] = useState(() => {
        try {
            // read from local storage
            const value = (localStorage.getItem(key));


            if(value) {
                return JSON.parse(value);
            } else {
                return initialValue;
            }
        } catch (error) {
            // handle errors
            console.error(error);
            return initialValue;
        }
    });
    // when the state or the key changes the useEffect runs again.
    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(storeValue));
        } catch (error) {
            console.error(error);
        }
    }, [storeValue, key]);

    return [storeValue, setStoreValue];
}

export default useLocalStorage;