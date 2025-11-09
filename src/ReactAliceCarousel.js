import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import "react-alice-carousel/lib/alice-carousel.css";
import photo1 from './photo1.jpeg';
import photo2 from './photo2.jpeg';

class ReactAliceCarousel extends React.Component {
    state={
        photo1:photo1,
        photo2:photo2,
        photo3:''
    }

    onSlideChange(e) {
        console.log('Item`s position during a change: ', e.item);
        console.log('Slide`s position during a change: ', e.slide);
      }
    
      onSlideChanged(e) {
        console.log('Item`s position after changes: ', e.item);
        console.log('Slide`s position after changes: ', e.slide);
      }
    
 
  render() {

    const responsive = {
        0: {
          items: 1
        },
        600: {
          items: 2
        },
        1024: {
          items: 3
        }
      };

    return (
      <div>
        <h3>AliceCarousel</h3>
        <AliceCarousel
          dotsDisabled={true}
          buttonsDisabled={true}
          ref={ el => this.Carousel = el }
        >
          <div className="yours-custom-class"><img src={this.state.photo1} height="300px" width="100%" /></div>
          <div className="yours-custom-class"><img src={this.state.photo2} height="300px" width="100%" /></div>

        </AliceCarousel>
        <br/><br/>
        <h3>AliceCarousel</h3>
        <AliceCarousel
            duration={400}
            autoPlay={true}
            startIndex = {1}
            fadeOutAnimation={true}
            mouseDragEnabled={true}
            playButtonEnabled={true}
            responsive={responsive}
            autoPlayInterval={2000}
            autoPlayDirection="rtl"
            autoPlayActionDisabled={true}
            onSlideChange={this.onSlideChange}
            onSlideChanged={this.onSlideChanged}
          >
            <div className="yours-custom-class"><img src={this.state.photo1} height="200px" width="100%" /></div>
            <div className="yours-custom-class"><img src={this.state.photo2} height="200px" width="100%" /></div>
            <div className="yours-custom-class"><img src={this.state.photo1} height="200px" width="100%" /></div>
            <div className="yours-custom-class"><img src={this.state.photo2} height="200px" width="100%" /></div>
            <div className="yours-custom-class"><img src={this.state.photo1} height="200px" width="100%" /></div>
          </AliceCarousel>
      </div>
    );
  }
}
export default ReactAliceCarousel;