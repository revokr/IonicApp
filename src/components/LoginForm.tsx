import { useState } from 'react';
import { IonButton, IonInput, IonItem, IonLabel, IonText } from '@ionic/react';
import { loginAdmin } from '../api/auth';

interface Props {
    onLoginSuccess: (message: string) => void;
}

const LoginForm: React.FC<Props> = ({ onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [parola, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async () => {
        try {
            const message = await loginAdmin({ email, parola });
            onLoginSuccess(message);
        } catch (err) {
            setError((err as Error).message);
        }
    };

    return (
        <>
            <IonItem>
                <IonLabel position="floating">Email</IonLabel>
                <IonInput value={email} onIonChange={e => setEmail(e.detail.value!)} />
            </IonItem>
            <IonItem>
                <IonLabel position="floating">Parola</IonLabel>
                <IonInput type="password" value={parola} onIonChange={e => setPassword(e.detail.value!)} />
            </IonItem>
            {error && <IonText color="danger">{error}</IonText>}
            <IonButton expand="full" onClick={handleSubmit}>Login</IonButton>
        </>
    );
};

export default LoginForm;
