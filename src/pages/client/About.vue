<script setup>
import Banner from './Banner.vue'
</script>

<template>
  <div>
    <Banner />

    <!-- About NhutDuy Coffee -->
    <div class="about-page">
      <!-- Header -->
      <header>
        <div class="header-content">
          <h1>About PhucThinh Food</h1>
          <p>Crafting exceptional coffee experiences since 2019</p>
        </div>
      </header>

      <div class="main-content">
        <!-- Story Section -->
        <div class="story-grid">
          <div class="story-image">
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80" 
              alt="NhutDuy Coffee Interior"
            />
            <div class="est">Est. 2019</div>
          </div>

          <div class="story-text">
            <h2>Our Story</h2>
            <p>Welcome to NhutDuy Coffee! Our journey began in 2019 with a simple mission to bring you the finest coffee experiences. We believe that every cup of coffee tells a story — a journey from the farm to your cup, filled with passion, dedication, and craft.</p>
            <p>We take pride in selecting only the highest-quality coffee beans from the world's most renowned coffee regions. Our passionate and experienced team works tirelessly to craft unique and refined flavors that celebrate the art of coffee making.</p>

            <div class="stats">
              <div>
                <strong>500+</strong>
                <span>Happy Customers</span>
              </div>
              <div>
                <strong>50+</strong>
                <span>Coffee Varieties</span>
              </div>
              <div>
                <strong>5+</strong>
                <span>Years Experience</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Mission & Vision -->
        <div class="mission-vision">
          <div class="card">
            <h3>Our Mission</h3>
            <p>To provide exceptional coffee experiences that bring people together, inspire creativity, and create moments of joy in everyday life.</p>
          </div>
          <div class="card">
            <h3>Our Vision</h3>
            <p>To become the leading coffee destination in Ho Chi Minh City, known for our premium quality, exceptional service, and warm hospitality.</p>
          </div>
        </div>

        <!-- Core Values -->
        <div class="core-values">
          <h2>Our Core Values</h2>
          <div class="values-grid">
            <div class="value-item">
              <span class="icon">☕</span>
              <h4>Quality</h4>
              <p>We never compromise on the quality of our coffee beans and brewing methods.</p>
            </div>
            <div class="value-item">
              <span class="icon">🤝</span>
              <h4>Community</h4>
              <p>Building connections and a sense of belonging for everyone.</p>
            </div>
            <div class="value-item">
              <span class="icon">🌱</span>
              <h4>Sustainability</h4>
              <p>Committed to environmentally responsible sourcing and practices.</p>
            </div>
            <div class="value-item">
              <span class="icon">❤️</span>
              <h4>Passion</h4>
              <p>Every cup is crafted with love and dedication to the art of coffee.</p>
            </div>
          </div>
        </div>

        <!-- Team -->
        <div class="team-section">
          <h2>Meet Our Team</h2>
          <div class="team-grid">
            <div class="team-member">
              <div class="avatar"></div>
              <h4>PhucThinh</h4>
              <p>Founder & Head Barista</p>
            </div>
            <div class="team-member">
              <div class="avatar"></div>
              <h4>Sarah Chen</h4>
              <p>Coffee Specialist</p>
            </div>
            <div class="team-member">
              <div class="avatar"></div>
              <h4>Mike Johnson</h4>
              <p>Customer Experience Manager</p>
            </div>
          </div>
        </div>

        <!-- From Bean to Cup -->
        <div class="process">
          <h2>From Bean to Cup</h2>
          <div class="process-grid">
            <div class="step"><span>1</span><strong>Sourcing</strong><p>We carefully select premium coffee beans from trusted farms.</p></div>
            <div class="step"><span>2</span><strong>Roasting</strong><p>Our master roasters carefully roast each batch to bring out unique flavors.</p></div>
            <div class="step"><span>3</span><strong>Brewing</strong><p>Expert baristas use precise techniques to extract the perfect cup.</p></div>
            <div class="step"><span>4</span><strong>Serving</strong><p>Your perfect cup is served with care and attention to detail.</p></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .about-page {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.6;
    color: #333;
  }

  header {
    background: #065f46;
    color: white;
    text-align: center;
    padding: 60px 20px;
  }

  .header-content h1 {
    font-size: 2.8rem;
    margin: 0 0 8px 0;
  }

  .main-content {
    max-width: 1280px;
    margin: 0 auto;
    padding: 40px 20px;
  }

  .story-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;
    margin-bottom: 80px;
  }

  .story-image img {
    width: 100%;
    border-radius: 16px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  }

  .est {
    text-align: center;
    margin-top: 12px;
    color: #666;
    font-weight: 500;
  }

  .story-text h2 {
    font-size: 2.4rem;
    color: #065f46;
    margin-bottom: 24px;
  }

  .stats {
    display: flex;
    justify-content: space-around;
    margin-top: 40px;
    text-align: center;
  }

  .stats strong {
    font-size: 2.8rem;
    color: #065f46;
    display: block;
  }

  .mission-vision {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    margin: 80px 0;
  }

  .card {
    background: #f8fafc;
    padding: 40px;
    border-radius: 12px;
    text-align: center;
  }

  .core-values h2,
  .team-section h2,
  .process h2 {
    text-align: center;
    font-size: 2.4rem;
    color: #065f46;
    margin-bottom: 50px;
  }

  .values-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 30px;
  }

  .value-item {
    text-align: center;
  }

  .value-item .icon {
    font-size: 3.5rem;
    margin-bottom: 16px;
    display: block;
  }

  .team-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 40px;
    text-align: center;
  }

  .avatar {
    width: 120px;
    height: 120px;
    background: #ddd;
    border-radius: 50%;
    margin: 0 auto 16px;
  }

  .process-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 30px;
  }

  .step {
    text-align: center;
  }

  .step span {
    display: inline-block;
    width: 50px;
    height: 50px;
    background: #065f46;
    color: white;
    border-radius: 50%;
    line-height: 50px;
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 12px;
  }

  @media (max-width: 768px) {
    .story-grid,
    .mission-vision {
      grid-template-columns: 1fr;
    }
  }
</style>