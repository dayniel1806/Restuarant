import './HomeFeatures.css';
import intercontinental from '../images/intercontinental.JPG'  
import local from "../images/localDishes.JPG"
import beverage from "../images/Beverages.JPG"
import breakfast from "../images/Breakfast.JPG"


function HomeFeatures() {
  return (
    <>
      <section class="features">
        <div class="feature">
          <i class="fas fa-utensils"></i>
          <h3>Diverse Menu</h3>
          <p>From intercontinental delicacies to local favorites.</p>
        </div>

        <div class="feature">
          <i class="fas fa-star"></i>
          <h3>Quality Food</h3>
          <p>Fresh ingredients prepared by expert chefs.</p>
        </div>

        <div class="feature">
          <i class="fas fa-clock"></i>
          <h3>Quick Service</h3>
          <p>Fast and efficient service for your convenience.</p>
        </div>

        <div class="feature">
          <i class="fas fa-map-marker-alt"></i>
          <h3>Great Location</h3>
          <p>Easily accessible with ample parking space.</p>
        </div>
      </section>

      <section class="menu-categories">
        <h2>Our Menu Categories</h2>
        <div class="category-container">
          <a href="/menu.html#intercontinentals" class="category-box">
            <img src= {intercontinental} alt="Intercontinental" />
            <h3>Intercontinental</h3>
            <p>Global flavors on one plate</p>
          </a>

          <a href="/menu.html#local" class="category-box">
            <img src= {local} alt="Local Dishes" />
            <h3>Local Dishes</h3>
            <p>Traditional homestyle cooking</p>
          </a>

          <a href="/menu.html#beverages" class="category-box">
            <img src= {beverage} alt="Beverages" />
            <h3>Beverages</h3>
            <p>The perfect addition to your meal</p>
          </a>

          <a href="/menu.html#breakfast" class="category-box">
            <img src= {breakfast}  alt="Breakfast" />
            <h3>Breakfast</h3>
            <p>Start your day right</p>
          </a>
        </div>
      </section>
    </>
  );
}

export default HomeFeatures;
