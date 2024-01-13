const isLocalStorageAvailable = (): boolean => {
    return typeof localStorage !== "undefined";
};

export { isLocalStorageAvailable };
