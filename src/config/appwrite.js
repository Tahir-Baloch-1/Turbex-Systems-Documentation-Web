import { Account, Client, Databases, ID } from 'appwrite';

const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT;
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID;
export const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID;
export const profileCollectionId = import.meta.env.VITE_APPWRITE_PROFILE_COLLECTION_ID;

export const isAppwriteConfigured = Boolean(endpoint && projectId);

const client = new Client();
if (isAppwriteConfigured) {
  client.setEndpoint(endpoint).setProject(projectId);
}

export const account = isAppwriteConfigured ? new Account(client) : null;
export const databases = isAppwriteConfigured && databaseId && profileCollectionId ? new Databases(client) : null;
export { ID };
