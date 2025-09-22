import React, { useEffect } from 'react';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route, Redirect } from 'react-router-dom';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Theme variables */
import './theme/variables.css';

/* Import your pages */
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import MemberDashboard from './pages/MemberDashboard';
import Payment from './pages/Payment';
import MyAttendance from './pages/MyAttendance';
import Calorie from './pages/Calorie';
import RegisterMember from './pages/RegisterMember';

setupIonicReact();

const App: React.FC = () => {
  useEffect(() => {
    // Force dark theme
    document.body.classList.add('dark');
    document.documentElement.classList.add('ion-palette-dark');
  }, []);

  return (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          <Route exact path="/home">
            <Home />
          </Route>

          <Route exact path="/admin">
            <AdminDashboard />
          </Route>
          <Route exact path="/member">
            <MemberDashboard />
          </Route>
          <Route exact path="/payment">
            <Payment />
          </Route>
          <Route exact path="/attendance">
            <MyAttendance />
          </Route>
          <Route exact path="/calorie">
            <Calorie />
          </Route>
          <Route exact path="/register">
            <RegisterMember />
          </Route>

          <Route exact path="/">
            <Redirect to="/home" />
          </Route>
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;