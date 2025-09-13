import api from "../api.js";

export default class SoundService {
    static async getSound(word) {
        try {
            const { data } = await api.get(`/sound/${encodeURIComponent(word)}`);
            return data; // { wav_base64: "..." }
        } catch (err) {
            console.error("Ошибка при запросе звука:", err);
            return null;
        }
    }
}
