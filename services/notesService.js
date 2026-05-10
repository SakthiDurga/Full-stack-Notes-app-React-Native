import { ID, Query } from "react-native-appwrite";
import databaseService from "./databaseService";

//Appwrite database and collection id
const dbID = process.env.EXPO_PUBLIC_APPWRITE_DB_ID;
const colID = process.env.EXPO_PUBLIC_APPWRITE_COL_NOTES_ID;

const notesService = {
    //get notes
    async getNotes(user_id) {
        if(!user_id){
            console.error('Error: missing user_id in getNotes()');
            return {
                data: [], error:'User ID is missing'
            }
        }

        try {
            const response = await databaseService.listDocuments(dbID, colID, [
            Query.equal('user_id', user_id)
        ]);
        return response;
        } catch (error) {
            console.log('error fetching notes: ', error.message);
            return { data: [], error: error.message };
        }

        
        
    },
    //Add new notes
    async addNote(user_id, text){
        if(!text){
            return {error: 'Note text cannot be empty'}
        }
        const data = {
            text: text,
            user_id: user_id,
        }
        const response = await databaseService.createDocument(dbID, colID, data, ID.unique());
        if(response?.error){
            return {error: response.error};
        }
        return {data: response};
    },
    //Delete Note
    async deleteNote(id){
        const response = await databaseService.deleteDocument(dbID, colID, id);
        if(response?.error){
            return{error: response.error};
        }
        return {success: true};
    },
    //update Note
    async updateNote(id, text){
        const response = await databaseService.updateDocument(dbID, colID, id,{text});
        if(response?.error){
            return {error: response.error};
        } 
        return {data : response};
    }
};

export default notesService;