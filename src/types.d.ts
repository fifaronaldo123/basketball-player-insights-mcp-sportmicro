declare module "@modelcontextprotocol/sdk" {
    export function createClient(options: { transport: string; apiKey: string }): { get: (path: string) => Promise<any> };
}