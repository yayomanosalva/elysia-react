declare module 'react-dom/server' {
    export function renderToReadableStream(
        element: React.ReactNode,
        options?: {
            identifierPrefix?: string;
            namespaceURI?: string;
            nonce?: string;
            bootstrapScripts?: string[];
            signal?: AbortSignal;
        }
    ): Promise<ReadableStream>;
}