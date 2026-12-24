import { Account, Client, Databases, ID } from 'appwrite';

const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT || 'https://sgp.cloud.appwrite.io/v1';
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID || '6b2d44a3000644335b0e';
export const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID || '6b2d4a4a002c90e42554';
export const profileCollectionId = import.meta.env.VITE_APPWRITE_PROFILE_COLLECTION_ID || '6b2d4df40031f7a2bdaa';

export const isAppwriteConfigured = Boolean(endpoint && projectId);

const client = new Client();
if (isAppwriteConfigured) {
  client.setEndpoint(endpoint).setProject(projectId);
}

export const account = isAppwriteConfigured ? new Account(client) : null;
export const databases = isAppwriteConfigured && databaseId && profileCollectionId ? new Databases(client) : null;
export { ID };
