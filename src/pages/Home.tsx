import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/react';
import React from 'react';

const Home: React.FC = () => {
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Home</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
                <h2>Welcome to your Ionic React App!</h2>
                <IonButton routerLink="/about">Go to About</IonButton>
            </IonContent>
        </IonPage>
    );
};

export default Home;
