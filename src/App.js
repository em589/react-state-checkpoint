import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor() {
    super();
    this.state = {
      person: {
        fullName: "EMNA MAHDHI",
        bio: "Ingénieure logicielle spécialisée en React, passionnée par la résolution de problèmes complexes.",

        imgSrc: "https://i.pinimg.com/originals/04/1e/86/041e865c20a1d317e0e2b967f8bc3ddf.jpg",
        profession: "Software developpeur",
      },
      shows: false,
      mountedTime: 0, // compteur
    };
    this.interval = null;
  }

  // Lifecycle : démarre le compteur
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1,
      }));
    }, 1000);
  }

  // Nettoyage
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // Méthode pour afficher/masquer le profil
  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { person, shows, mountedTime } = this.state;

    const containerStyle = {
      textAlign: "center",
      marginTop: "50px",
      fontFamily: "Poppins, sans-serif",
    };

    const cardStyle = {
      width: "320px",
      margin: "auto",
      padding: "20px",
      borderRadius: "15px",
      background: "linear-gradient(135deg, #c31432, #240b36)",
      color: "white",
      boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
      transition: "transform 0.3s ease",
    };

    const imgStyle = {
      width: "100%",
      borderRadius: "15px",
      marginBottom: "15px",
    };

    const buttonStyle = {
      marginTop: "25px",
      padding: "10px 25px",
      fontSize: "16px",
      border: "none",
      borderRadius: "10px",
      backgroundColor: shows ? "#ff4b2b" : "#4CAF50",
      color: "white",
      cursor: "pointer",
      transition: "0.3s",
    };

    return (
      <div style={containerStyle}>
        <h1> My Profil</h1>

        <button onClick={this.toggleShow} style={buttonStyle}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={cardStyle}>
            <img src={person.imgSrc} alt={person.fullName} style={imgStyle} />
            <h2>{person.fullName}</h2>
            <h4>{person.profession}</h4>
            <p>{person.bio}</p>
          </div>
        )}

        <h3 style={{ marginTop: "20px", color: "#333" }}>
          ⏱ Time since mounted: {mountedTime} seconds
        </h3>
      </div>
    );
  }
}

export default App;
