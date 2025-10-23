import axios from "axios";

const API_URL = "http://localhost:5000/api/curse";

export interface Cursa {
    id?: number;
    nume: string;
    capacitateMotor: number;
    nrParticipantiPosibili: number;
}

export async function getCurse(): Promise<Cursa[]> {
    const response = await axios.get(API_URL);
    return response.data;
}

export async function addCursa(cursa: Cursa): Promise<void> {
    await axios.post(API_URL, cursa);
}
