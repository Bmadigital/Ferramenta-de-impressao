
export const login = async (username: string, password: string): Promise<boolean> => {
    // Simulate API call
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(username === 'admin' && password === 'admin');
        }, 500);
    });
};
