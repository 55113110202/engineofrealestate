import { Client, Databases, Account, ID, Query } from 'appwrite';
import { Client as NodeClient, Databases as NodeDatabases, ID as NodeID } from 'node-appwrite';

function getEnvVar(name: string, fallback?: string): string {
  const value = process.env[name];
  if (!value && fallback === undefined) {
    console.warn(`[Appwrite] Missing environment variable: ${name}`);
    return '';
  }
  return value || fallback || '';
}

// Server-side client
export const createServerClient = () => {
  const endpoint = getEnvVar('APPWRITE_ENDPOINT');
  const projectId = getEnvVar('APPWRITE_PROJECT_ID');
  const apiKey = getEnvVar('APPWRITE_API_KEY');

  if (!endpoint || !projectId || !apiKey) {
    throw new Error('Missing Appwrite server configuration. Check APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID, APPWRITE_API_KEY');
  }

  const client = new NodeClient()
    .setEndpoint(endpoint)
    .setProject(projectId)
    .setKey(apiKey);

  return {
    client,
    databases: new NodeDatabases(client),
  };
};

// Client-side
export const createClientSideClient = () => {
  const endpoint = getEnvVar('NEXT_PUBLIC_APPWRITE_ENDPOINT');
  const projectId = getEnvVar('NEXT_PUBLIC_APPWRITE_PROJECT_ID');

  if (!endpoint || !projectId) {
    throw new Error('Missing Appwrite client configuration. Check NEXT_PUBLIC_APPWRITE_ENDPOINT, NEXT_PUBLIC_APPWRITE_PROJECT_ID');
  }

  const client = new Client()
    .setEndpoint(endpoint)
    .setProject(projectId);

  return {
    client,
    databases: new Databases(client),
    account: new Account(client),
  };
};

// Helper to clean ID values (remove quotes and whitespace)
function cleanId(value: string): string {
  return value.replace(/^["'\s]+|["'\s]+$/g, '').trim();
}

// Use fallbacks for backwards compatibility, but log warnings
export const DATABASE_ID = cleanId(getEnvVar('APPWRITE_DATABASE_ID', '6976581d000631f6e0ac'));
export const COLLECTIONS = {
  OWNER_DETAILS: cleanId(getEnvVar('COLLECTION_OWNER_DETAILS', '697659d10da18a01d5e5')),
  PROPERTY_LISTINGS: cleanId(getEnvVar('COLLECTION_PROPERTY_LISTINGS', '69765961dbf13d704ddc')),
  PRIVATE_ADDRESS: cleanId(getEnvVar('COLLECTION_PRIVATE_ADDRESS', '697659d3b1e8668fdbdd')),
  PROPERTY_SEO: cleanId(getEnvVar('COLLECTION_PROPERTY_SEO', '697659d54f7cf9ed32ed')),
  SERVICE_SEEKER: cleanId(getEnvVar('COLLECTION_SERVICE_SEEKER', '69765efc05b594b8a0f8')),
};

export { ID, Query };
export { ID as NodeID } from 'node-appwrite';
