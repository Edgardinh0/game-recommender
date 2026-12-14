const getImageUrl = (url: string) => {
    return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=600&q=80`
}

export {getImageUrl}