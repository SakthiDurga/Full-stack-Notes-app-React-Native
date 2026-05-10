import { database } from "./appwrite";

const databaseService = {
    // List documents
    async listDocuments(dbID, colID, queries = []){
        try{
            const response = await database.listDocuments(dbID, colID, queries);
            return { data : response.documents || [], error: null };
        }
        catch(error){
            console.error('Error fetching documents: ', error.message);
            return {error: error.message}
        }
    },
    //create documents
    async createDocument(dbID, colID, data, id=null){
        try {
            return await database.createDocument(dbID, colID, id || undefined, data)
        } catch (error) {
            console.error('Error creating document', error.message);
            return {
                error: error.message,
            };
        }
    },
    //delete document
    async deleteDocument(dbID, colID, id){
        try {
            await database.deleteDocument(dbID, colID, id);
            return {success: true};
        } catch (error) {
            console.error('Error deleting document: ', error.message);
            return {error: error.message};
        }
    },
    //update document
    async updateDocument(dbID, colID, id, data){
        try {
            return await database.updateDocument(dbID, colID, id, data);
        } catch (error) {
            console.error('Error updating document: ', error.message);
            return {error: error.message};
        }
    }
};

export default databaseService;