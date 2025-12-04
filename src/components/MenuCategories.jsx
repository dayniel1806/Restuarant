import "./MenuCategories.css";
import salmon from "../images/grilled-salmon.webp";
import burger from "../images/burgerndfRIES.jpg";
import pasta from "../images/chicken-alfredo-pasta-.webp";
import spag from "../images/Weeknight-Spaghtetti-Bolognese.webp";
import pizza from "../images/pizza.webp";

import jollof from "../images/jollof.webp"
import yam from "../images/pounded yam.webp"
import pepperSoup from "../images/Goat-Meat-Pepper-Soup.webp"
import efo from "../images/efo-riro-.webp"


import pancake from "../images/Fluffy-Fluffy-Pancakes.webp"
import akara from "../images/akara.webp"
import engBreak from "../images/english_breakfast.webp"
import egg from '../images/yam.webp'


import palmWine from "../images/palm wine.webp"
import zobo from "../images/zobo.webp"


function MenuCategories() {
  return (
    <>
      <section class="MealCategories">
        <div class="category-section" id="intercontinental">
          <h1>INTERCONTINENTAL</h1>
        </div>
        <div class="cards-grid">
          <div class="food-card">
            <img src={salmon} alt="Grilled Salmon" />
            <div class="card-body">
              <h3>Grilled Salmon with Lemon Butter</h3>
              <p>₦8,500</p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div class="food-card">
            <img src={burger} alt="Burger" />
            <div class="card-body">
              <h3>Beef Burger & Fries</h3>
              <p>₦5,500</p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div class="food-card">
            <img src={pasta} alt="Alfredo Pasta" />
            <div class="card-body">
              {" "}
              /<h3>Chicken Alfredo Pasta</h3>
              <p>₦4,500</p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div class="food-card">
            <img src={spag} alt="Bolognese Spag" />
            <div class="card-body">
              <h3>Bolognese Spaghetti</h3>
              <p>₦4,500</p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div class="food-card">
            <img src={pizza} alt="Pepperonni Pizza" />
            <div class="card-body">
              <h3>Pepperoni Pizza</h3>
              <p>₦8,500</p>
              <button>Add to Cart</button>
            </div>
          </div>
        </div>

        <div class="category-section" id="local-dishes" >
        <h1>LOCAL DISHES</h1>
        </div>
        <div class="cards-grid">
          <div class="food-card">
            <img src= {jollof} alt="Jollof" />
            <div class="card-body">
              <h3>Jollof Rice & Chicken</h3>
              <p>₦3,000</p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div class="food-card">
            <img src={yam} alt="Egusi" />
            <div class="card-body">
              <h3>Egusi Soup & Pounded Yam</h3>
              <p>₦3,800</p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div class="food-card">
            <img
              src= {pepperSoup}
              alt="Bolognese Spag"
            />
            <div class="card-body">
              <h3>Goat Meat Pepper Soup</h3>
              <p>₦10,000</p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div class="food-card">
            <img src={efo} alt="Bolognese Spag" />
            <div class="card-body">
              <h3>Efo Riro Soup With Assorted Meat</h3>
              <p>₦20,000</p>
              <button>Add to Cart</button>
            </div>
          </div>
        </div>

        <div class="category-section" id="breakfast">
          <h1>BREAKFAST</h1>
        </div>
        <div class="cards-grid">
          <div class="food-card">
            <img src={pancake} alt="Pancakes" />
            <div class="card-body">
              <h3>Fluffy Pancakes with Syrup</h3>
              <p>₦2,500</p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div class="food-card">
            <img src={akara} alt="akara" />
            <div class="card-body">
              <h3>Akara And Pap</h3>
              <p>₦3,000</p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div class="food-card">
            <img src={engBreak} alt="english Breakfast" />
            <div class="card-body">
              <h3>Full English Breakfast</h3>
              <p>₦12,500</p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div class="food-card">
            <img src={egg} alt="yam" />
            <div class="card-body">
              <h3>Yam and Egg Sauce</h3>
              <p>₦3,200</p>
              <button>Add to Cart</button>
            </div>
          </div>
        </div>

        <div class="category-section" id="beverages">
          <h1>BEVERAGES</h1>
        </div>
        <div class="cards-grid">
          <div class="food-card">
            <img src= {palmWine} alt="Palm Wine" />
            <div class="card-body">
              <h3>Palm Wine (Glass)</h3>
              <p>₦1,200</p>
              <button>Add to Cart</button>
            </div>
          </div>

          <div class="food-card">
            <img src={zobo} alt="zobo" />
            <div class="card-body">
              <h3>Zobo Drink</h3>
              <p>₦2,000</p>
              <button>Add to Cart</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default MenuCategories;
