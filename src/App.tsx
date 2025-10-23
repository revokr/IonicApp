import { IonApp, IonRouterOutlet } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route } from 'react-router-dom';
import LoginPage from "./pages/LoginPage";
import CursePage from "./pages/CursePage";

const App: React.FC = () => (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          <Route exact path="/" component={LoginPage} />
            <Route exact path="/curse" component={CursePage} />
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
);

export default App;
