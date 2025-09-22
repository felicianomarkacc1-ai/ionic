import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from "@ionic/react";

import { 
  home, 
  star, 
  logIn, 
  informationCircle,
  playCircle,
  trophyOutline
} from "ionicons/icons";
import "./Home.css";

const Home: React.FC = () => {
  return (
    <IonPage>
      {/* Header with proper Ionic styling */}
      <IonHeader className="ion-no-border">
        <IonToolbar color="dark">
          <IonTitle>
            <span style={{ fontSize: '1.4rem' }}>🏋️ ActiveCore</span>
          </IonTitle>
          <IonButtons slot="end">
            <IonButton fill="clear" routerLink="/home">
              <IonIcon icon={home} />
            </IonButton>
            <IonButton fill="clear" routerLink="/features">
              <IonIcon icon={star} />
            </IonButton>
            <IonButton fill="clear" routerLink="/login">
              <IonIcon icon={logIn} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      {/* Main Content */}
      <IonContent className="ion-padding">
        {/* Hero Section */}
        <div className="hero">
          <h1>Transform Your Life Today</h1>
          <p>
            Join ActiveCore and experience a new way of fitness tracking,
            personalized training, and community support. Start your journey
            to a healthier, stronger you.
          </p>
          <div className="cta-buttons">
            <IonButton 
              expand="block" 
              color="primary" 
              routerLink="/payment"
              size="large"
            >
              <IonIcon icon={playCircle} slot="start" />
              Start Your Journey
            </IonButton>
            <IonButton 
              expand="block" 
              fill="outline" 
              color="primary"
              routerLink="/features"
              size="large"
            >
              <IonIcon icon={informationCircle} slot="start" />
              Learn More
            </IonButton>
          </div>
        </div>

        {/* Stats Section with better organization */}
        <IonGrid className="stats-grid">
          <IonRow className="ion-justify-content-center">
            <IonCol size="12" sizeSm="6" sizeMd="3">
              <IonCard button>
                <IonCardHeader>
                  <IonCardTitle>5,000+</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <strong>Active Members</strong>
                  <br />
                  <small>Growing daily</small>
                </IonCardContent>
              </IonCard>
            </IonCol>
            <IonCol size="12" sizeSm="6" sizeMd="3">
              <IonCard button>
                <IonCardHeader>
                  <IonCardTitle>500+</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <strong>Classes Weekly</strong>
                  <br />
                  <small>Various disciplines</small>
                </IonCardContent>
              </IonCard>
            </IonCol>
            <IonCol size="12" sizeSm="6" sizeMd="3">
              <IonCard button>
                <IonCardHeader>
                  <IonCardTitle>50+</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <strong>Expert Trainers</strong>
                  <br />
                  <small>Certified professionals</small>
                </IonCardContent>
              </IonCard>
            </IonCol>
            <IonCol size="12" sizeSm="6" sizeMd="3">
              <IonCard button>
                <IonCardHeader>
                  <IonCardTitle>95%</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <strong>Success Rate</strong>
                  <br />
                  <small>Member satisfaction</small>
                </IonCardContent>
              </IonCard>
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* Additional Features Section */}
        <div style={{ margin: '3rem 0' }}>
          <h2 style={{ 
            textAlign: 'center', 
            marginBottom: '2rem',
            color: 'var(--primary-color)'
          }}>
            Why Choose ActiveCore?
          </h2>
          <IonGrid>
            <IonRow>
              <IonCol size="12" sizeMd="4">
                <div style={{ textAlign: 'center', padding: '1rem' }}>
                  <IonIcon 
                    icon={trophyOutline} 
                    style={{ fontSize: '3rem', color: 'var(--primary-color)' }} 
                  />
                  <h3>Proven Results</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Our members achieve their fitness goals 95% of the time
                  </p>
                </div>
              </IonCol>
              <IonCol size="12" sizeMd="4">
                <div style={{ textAlign: 'center', padding: '1rem' }}>
                  <IonIcon 
                    icon={star} 
                    style={{ fontSize: '3rem', color: 'var(--primary-color)' }} 
                  />
                  <h3>Expert Guidance</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Work with certified trainers and nutrition specialists
                  </p>
                </div>
              </IonCol>
              <IonCol size="12" sizeMd="4">
                <div style={{ textAlign: 'center', padding: '1rem' }}>
                  <IonIcon 
                    icon={home} 
                    style={{ fontSize: '3rem', color: 'var(--primary-color)' }} 
                  />
                  <h3>Flexible Training</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Train at home, in the gym, or anywhere you prefer
                  </p>
                </div>
              </IonCol>
            </IonRow>
          </IonGrid>
        </div>

        {/* Footer */}
        <footer>
          <p>&copy; 2025 ActiveCore. All rights reserved.</p>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
            Transform your fitness journey with us
          </p>
        </footer>
      </IonContent>
    </IonPage>
  );
};

export default Home;