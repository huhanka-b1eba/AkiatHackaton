import api from "../api.js";


export default class StoryService {
    static async createStory(name, start_of_story, hobbies) {
        try {
            const { data } = await api.post(`/story`, {
                name,
                start_of_story,
                hobbies
            });

            return data;
        } catch (err) {
            console.error(err);
        }
    }
}