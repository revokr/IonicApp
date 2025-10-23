import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/react';
import LoginForm from '../components/LoginForm';
import { useHistory } from 'react-router-dom';

const LoginPage: React.FC = () => {
    const history = useHistory();

    const handleLoginSuccess = (message: string) => {
        alert(message); // afișează mesajul primit de la server
        // redirecționează către dashboard
        history.push('/curse');
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Admin Login</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
                <LoginForm onLoginSuccess={handleLoginSuccess} />
            </IonContent>
        </IonPage>
    );
};

export default LoginPage;
