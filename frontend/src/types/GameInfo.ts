export type GameInfo = {
    background_image: string,
    description: string | null,
    genres: string,
    id: number,
    rating: number,
    release_date: string,
    screenshots: Array<{url: string, position: number}>,
    tags: string,
    title: string,
    trailer: {url: string, type: string}
}