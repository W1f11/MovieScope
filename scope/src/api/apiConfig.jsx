const apiConfig = {
    baseUrl: 'https://api.themoviedb.org/3/',
    apiKey: 'e991dffb56a82a85705c12a21ff052ec',
    originalImage: (imgPath) => `https://image.tmdb.org/t/p/original/${imgPath}`,
    w500Image: (imgPath) => `https://image.tmdb.org/t/p/w500/${imgPath}`
};

export default apiConfig;
