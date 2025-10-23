import React, { useEffect, useState } from "react";
import { IonPage, IonHeader, IonTitle, IonContent, IonList, IonItem, IonInput, IonButton, IonLabel } from "@ionic/react";
import { getCurse, addCursa, Cursa } from "../api/cursaApi";
import { connectWebSocket } from "../api/websocket";

const CursePage: React.FC = () => {
    const [curse, setCurse] = useState<Cursa[]>([]);
    const [newCursa, setNewCursa] = useState<Cursa>({
        nume: "",
        capacitateMotor: 0,
        nrParticipantiPosibili: 0,
    });

    const loadCurse = async () => {
        const data = await getCurse();
        setCurse(data);
    };

    useEffect(() => {
        loadCurse();

        const client = connectWebSocket(() => loadCurse());
        client.onDisconnect = () => console.log('Disconnected from WebSocket');

        return () => {
            client.deactivate();
        };
    }, []);

    const handleAdd = async () => {
        await addCursa(newCursa);
        setNewCursa({ nume: "", capacitateMotor: 0, nrParticipantiPosibili: 0 });
    };

    return (
        <IonPage>
            <IonHeader>
                <IonTitle>Curse</IonTitle>
            </IonHeader>
            <IonContent className="ion-padding">
                <IonList>
                    {curse.map((cursa) => (
                        <IonItem key={cursa.id}>
                            <IonLabel>
                                {cursa.nume} — {cursa.capacitateMotor}cc ({cursa.nrParticipantiPosibili} locuri)
                            </IonLabel>
                        </IonItem>
                    ))}
                </IonList>

                <IonInput
                    label="Nume"
                    value={newCursa.nume}
                    onIonChange={(e) => setNewCursa({ ...newCursa, nume: e.detail.value! })}
                />
                <IonInput
                    label="Capacitate Motor"
                    type="number"
                    value={newCursa.capacitateMotor}
                    onIonChange={(e) => setNewCursa({ ...newCursa, capacitateMotor: Number(e.detail.value) })}
                />
                <IonInput
                    label="Nr Participanti"
                    type="number"
                    value={newCursa.nrParticipantiPosibili}
                    onIonChange={(e) => setNewCursa({ ...newCursa, nrParticipantiPosibili: Number(e.detail.value) })}
                />
                <IonButton expand="block" onClick={handleAdd}>Adaugă cursă</IonButton>
            </IonContent>
        </IonPage>
    );
};

export default CursePage;
