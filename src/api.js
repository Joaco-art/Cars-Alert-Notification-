import { ApifyClient } from 'apify-client';

// Initialize the ApifyClient with API token
const client = new ApifyClient({
    token: 'apify_api_jlByc0mw3hksC0ddHMCJdVQNGDLf3I39JgAo',
});

// Prepare Actor input
const input = {
    maxResults: 10,
    category: 'CAR',
    sort: 'relevance',
};

(async () => {
    // Run the Actor and wait for it to finish
    const run = await client.actor("DKQ4rrHjomlGKsYIT").call(input);

    // Fetch and print Actor results from the run's dataset (if any)
    console.log('Results from dataset');
    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    items.forEach((item) => {
        console.dir(item);
    });
})();