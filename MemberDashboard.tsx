import React, { useEffect, useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
} from "@ionic/react";
import "./MemberDashboard.css";

const MemberDashboard: React.FC = () => {
  const [memberName, setMemberName] = useState("John Doe");
  const [firstName, setFirstName] = useState("John");

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
      try {
        const parsedUser = JSON.parse(currentUser);
        setMemberName(parsedUser.fullName);
        setFirstName(parsedUser.fullName.split(" ")[0]);
      } catch (err) {
        console.error("Invalid user data in localStorage");
      }
    }
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Member Dashboard</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <div className="dashboard-container">
          {/* Sidebar */}
          <aside className="sidebar">
            <div className="profile-section">
              <div className="profile-avatar">
                <i className="fas fa-user"></i>
              </div>
              <h2 className="profile-name">{memberName}</h2>
              <span className="membership-status">Premium Member</span>
            </div>

            <nav>
              <ul className="nav-menu">
                <li className="nav-item">
                  <a href="#" className="nav-link active">
                    <i className="fas fa-home"></i>
                    Dashboard
                  </a>
                </li>
                <li className="nav-item">
                  <a href="/myattendance" className="nav-link">
                    <i className="fas fa-calendar-check"></i>
                    Attendance
                  </a>
                </li>
                <li className="nav-item">
                  <a href="/calorie" className="nav-link">
                    <i className="fas fa-calculator"></i>
                    Calorie Calculator
                  </a>
                </li>
                <li className="nav-item">
                  <a href="/mealplan" className="nav-link">
                    <i className="fas fa-utensils"></i>
                    Meal Plan
                  </a>
                </li>
                <li className="nav-item">
                  <a href="/progress" className="nav-link">
                    <i className="fas fa-chart-line"></i>
                    Progress
                  </a>
                </li>
                <li className="nav-item">
                  <a href="/settings" className="nav-link">
                    <i className="fas fa-cog"></i>
                    Settings
                  </a>
                </li>
                <li className="nav-item">
                  <a href="/logout" className="nav-link">
                    <i className="fas fa-sign-out-alt"></i>
                    Logout
                  </a>
                </li>
              </ul>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="main-content">
            <div className="content-wrapper">
              <header className="page-header">
                <div className="welcome-text">
                  <h1>Welcome back, {firstName}! 👋</h1>
                  <p>Track your fitness journey and achieve your goals</p>
                </div>
                <div className="quick-stats">
                  <span className="attendance-streak">
                    <i className="fas fa-fire"></i>
                    Streak: 5 days
                  </span>
                </div>
              </header>

              <section className="dashboard-grid">
                <div className="dashboard-card">
                  <i className="fas fa-calculator card-icon"></i>
                  <h3 className="card-title">Check My Calories</h3>
                  <p className="card-description">
                    Calculate your daily calorie needs
                  </p>
                </div>

                <div className="dashboard-card">
                  <i className="fas fa-utensils card-icon"></i>
                  <h3 className="card-title">Meal Planner</h3>
                  <p className="card-description">
                    View your personalized meal plan
                  </p>
                </div>

                <div className="dashboard-card">
                  <i className="fas fa-chart-line card-icon"></i>
                  <h3 className="card-title">Track Progress</h3>
                  <p className="card-description">
                    Monitor your fitness journey
                  </p>
                </div>

                <div className="dashboard-card">
                  <i className="fas fa-id-card card-icon"></i>
                  <h3 className="card-title">Digital Card</h3>
                  <p className="card-description">
                    Access your membership details
                  </p>
                </div>
              </section>

              <section className="progress-section">
                <div className="progress-header">
                  <h2 className="progress-title">Your Progress</h2>
                  <button className="btn-update">Update Progress</button>
                </div>

                <div className="progress-grid">
                  <div className="progress-item">
                    <h4>Weight</h4>
                    <p>75 kg</p>
                  </div>
                  <div className="progress-item">
                    <h4>Body Fat</h4>
                    <p>18%</p>
                  </div>
                  <div className="progress-item">
                    <h4>Muscle Mass</h4>
                    <p>32%</p>
                  </div>
                  <div className="progress-item">
                    <h4>BMI</h4>
                    <p>22.5</p>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default MemberDashboard;