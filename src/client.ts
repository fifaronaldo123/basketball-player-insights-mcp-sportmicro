import { createClient } from '@modelcontextprotocol/sdk';

// Create a client to connect to Sportmicro API
const sportmicroClient = createClient({
    transport: 'stdio',
    apiKey: process.env.SPORTMICRO_API_KEY || ''
});

// Function to get player data
export const getPlayer = async (playerId: string) => {
    try {
        const response = await sportmicroClient.get(`/players/${playerId}`);
        return response;
    } catch (error) {
        console.error('Error fetching player data:', error);
        throw error;
    }
};

export default sportmicroClient;