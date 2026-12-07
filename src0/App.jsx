import { Carousel } from "./Carousel";
//import { Carousel2 } from "./Carousel2";
// import car1 from "./images/car03.jpg";
// import car2 from "./images/car05.jpg";
// import car3 from "./images/car06.jpg";
// import car4 from "./images/car07.jpg";
    //const imageUrls = [car1,car2,car3,car4];
const imageUrls = [
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800",
  "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=800",
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800"
];
const App = () => {
    return (
        <div className="hf bg72 fyc">
            <h3>Image Carhousel with Swiper Library</h3>
            <div className="fyc bg71 p3 br2 mt2">
                <div className="mt2">
                    <Carousel images={imageUrls} />
                </div>
            </div>
        </div>
    );
};
export default App;