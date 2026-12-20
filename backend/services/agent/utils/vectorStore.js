import { Index } from "@upstash/vector";
import { embeddings } from "./embedding.js";

const index = new Index({
    url: process.env.UPSTASH_VECTOR_REST_URL,
    token: process.env.UPSTASH_VECTOR_REST_TOKEN
});

export const createVectorStore = async (collectionName, docs) => {
    const vectors = await embeddings.embedDocuments(
        docs.map(doc => doc.pageContent)
    );

    const records = docs.map((doc, i) => ({
        id: `${collectionName}-${i}`,
        vector: vectors[i],
        metadata: {
            ...doc.metadata,
            pageContent: doc.pageContent
        }
    }));

    await index.upsert(records);

    return {
        similaritySearch: async (query, k = 5) => {
            const queryVector = await embeddings.embedQuery(query);

            const results = await index.query({
                vector: queryVector,
                topK: k,
                includeMetadata: true
            });

            return results.map(result => ({
                pageContent: result.metadata.pageContent,
                metadata: result.metadata
            }));
        }
    };
};

export const deleteVectorCollection = async (collectionName) => {
    const result = await index.range({
        cursor: "0",
        limit: 1000,
        includeMetadata: true
    });

    const ids = result.vectors
        .filter(vector => vector.id.startsWith(`${collectionName}-`))
        .map(vector => vector.id);

    if (ids.length > 0) {
        await index.delete(ids);
    }
};