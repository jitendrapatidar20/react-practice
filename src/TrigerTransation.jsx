import React from "react";
import { BrowserRouter as Router } from "react-router-dom";

import "react-tiger-transition/styles/main.min.css";
import { Navigation, Route, Screen, Link, glide } from "react-tiger-transition";

glide({
  name: 'glide-left'
});
glide({
  name: 'glide-right',
  direction: 'right'
});

const screenStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

document.getElementById("root").style.height = "100vh";

export default () => (
  <Router>
   <h1 align="center">React Tiger Transition</h1>
    <Navigation>
    
      <Route exact path="/">
        <Screen
          style={{
            backgroundColor: "#fff",
            ...screenStyle
          }}
          >
          <Link to="/menu1" transition='glide-left'>Menu 1
          </Link>
          <Link to="/menu2" transition='glide-left'>Menu 2
          </Link>
        </Screen>
      </Route>

      <Route
        exact
        path="/menu1"
        screen // shorthand to wrap children with screen
        screenProps={{
          style: {
            backgroundColor: "#fff",
            ...screenStyle
          }
        }}
      >
      <Link to="/" transition='glide-right'>
          Back to home page
        </Link>

      </Route>

      <Route
        exact
        path="/menu2"
        screen // 
        screenProps={{
          style: {
            backgroundColor: "#fff",
            ...screenStyle
          }
        }}
      >
        <Link to="/" transition='glide-right'>
          Back to home page
        </Link>

      </Route>
    </Navigation>
  </Router>
);
