import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super()
    this.state = {
      likes: 0,
      dislikes: 0,

      handleLike: () => {
        this.setState((prevState) => ({
          likes: prevState.likes + 1
        }));

      },

      handleDislike: () => {
        this.setState((prevState) => ({
          dislikes: prevState.dislikes + 1
        }));
      }
    };
  }
  render() {
    return (
     <>
     <div className = 'content-rating'>
      <p>
      React is a popular open-source JavaScript library for building user interfaces (UIs), primarily for single-page applications. It was developed by Facebook and allows developers to create reusable UI components that efficiently update and render when data changes.
     </p>
     <div className= 'rating-buttons'>
      < button className= "like-button" onClick={this.state.handleLike} >
        Like ({this.state.likes})
      </button>
      < button className = "dislike-button" onClick={this.state.handleDislike}>
        Dislike ({this.state.dislikes})
      </button>
     </div>
     </div>
     </>
    );
  }
}

export default ContentRating;