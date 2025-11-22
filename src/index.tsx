import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Enable CORS for API routes
app.use('/api/*', cors())

// Serve static files from public directory
app.use('/static/*', serveStatic({ root: './public' }))

// API route - Contact form endpoint
app.post('/api/contact', async (c) => {
  try {
    const { name, email, message } = await c.req.json()
    
    // In a real application, you would send email or save to database
    console.log('Contact form submission:', { name, email, message })
    
    return c.json({ 
      success: true, 
      message: 'Thank you for your message! I will get back to you soon.' 
    })
  } catch (error) {
    return c.json({ 
      success: false, 
      message: 'Failed to send message. Please try again.' 
    }, 500)
  }
})

// Main portfolio page
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>FlexVision - Creative Portfolio</title>
        <link href="/static/styles.css" rel="stylesheet">
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    </head>
    <body>
        <!-- Navigation -->
        <nav class="navbar" id="navbar">
            <div class="nav-container">
                <div class="logo">
                    <span class="logo-flex">Flex</span><span class="logo-vision">Vision</span>
                </div>
                <ul class="nav-menu" id="nav-menu">
                    <li><a href="#home" class="nav-link">Home</a></li>
                    <li><a href="#about" class="nav-link">About</a></li>
                    <li><a href="#services" class="nav-link">Services</a></li>
                    <li><a href="#portfolio" class="nav-link">Portfolio</a></li>
                    <li><a href="#skills" class="nav-link">Skills</a></li>
                    <li><a href="#testimonials" class="nav-link">Testimonials</a></li>
                    <li><a href="#contact" class="nav-link">Contact</a></li>
                </ul>
                <div class="hamburger" id="hamburger">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section id="home" class="hero">
            <div class="hero-particles"></div>
            <div class="hero-content">
                <div class="hero-text">
                    <h1 class="hero-title">
                        <span class="title-line">Welcome to</span>
                        <span class="title-line title-highlight">FlexVision</span>
                    </h1>
                    <p class="hero-subtitle">Creative Developer & Designer</p>
                    <p class="hero-description">Transforming ideas into stunning digital experiences</p>
                    <div class="hero-buttons">
                        <a href="#portfolio" class="btn btn-primary">View My Work</a>
                        <a href="#contact" class="btn btn-secondary">Get In Touch</a>
                    </div>
                </div>
                <div class="hero-image">
                    <div class="hero-avatar">
                        <div class="avatar-ring"></div>
                        <div class="avatar-content">
                            <i class="fas fa-user-astronaut"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div class="scroll-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </section>

        <!-- About Section -->
        <section id="about" class="about">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">About Me</h2>
                    <div class="title-underline"></div>
                </div>
                <div class="about-content">
                    <div class="about-image">
                        <div class="about-img-wrapper">
                            <i class="fas fa-code"></i>
                        </div>
                    </div>
                    <div class="about-text">
                        <h3>Hi, I'm a Passionate Creative Developer</h3>
                        <p>With over 5 years of experience in web development and design, I specialize in creating beautiful, functional, and user-friendly digital experiences. My passion lies in transforming complex problems into simple, elegant solutions.</p>
                        <p>I believe in the power of clean code, stunning design, and seamless user experience. Every project I work on is an opportunity to push boundaries and create something extraordinary.</p>
                        <div class="about-stats">
                            <div class="stat-item">
                                <span class="stat-number" data-target="150">0</span>
                                <span class="stat-label">Projects Completed</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-number" data-target="120">0</span>
                                <span class="stat-label">Happy Clients</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-number" data-target="5">0</span>
                                <span class="stat-label">Years Experience</span>
                            </div>
                        </div>
                        <a href="#contact" class="btn btn-primary">Hire Me</a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Services Section -->
        <section id="services" class="services">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">Services</h2>
                    <div class="title-underline"></div>
                    <p class="section-subtitle">What I Offer</p>
                </div>
                <div class="services-grid">
                    <div class="service-card">
                        <div class="service-icon">
                            <i class="fas fa-laptop-code"></i>
                        </div>
                        <h3>Web Development</h3>
                        <p>Building responsive and modern websites using the latest technologies and frameworks.</p>
                    </div>
                    <div class="service-card">
                        <div class="service-icon">
                            <i class="fas fa-mobile-alt"></i>
                        </div>
                        <h3>Mobile Design</h3>
                        <p>Creating beautiful mobile-first designs that work seamlessly across all devices.</p>
                    </div>
                    <div class="service-card">
                        <div class="service-icon">
                            <i class="fas fa-paint-brush"></i>
                        </div>
                        <h3>UI/UX Design</h3>
                        <p>Designing intuitive user interfaces with exceptional user experience in mind.</p>
                    </div>
                    <div class="service-card">
                        <div class="service-icon">
                            <i class="fas fa-rocket"></i>
                        </div>
                        <h3>Performance</h3>
                        <p>Optimizing websites for speed, performance, and search engine visibility.</p>
                    </div>
                    <div class="service-card">
                        <div class="service-icon">
                            <i class="fas fa-cog"></i>
                        </div>
                        <h3>Maintenance</h3>
                        <p>Providing ongoing support and maintenance to keep your site running smoothly.</p>
                    </div>
                    <div class="service-card">
                        <div class="service-icon">
                            <i class="fas fa-users"></i>
                        </div>
                        <h3>Consulting</h3>
                        <p>Offering expert advice on technology choices and digital strategy.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Portfolio Section -->
        <section id="portfolio" class="portfolio">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">Portfolio</h2>
                    <div class="title-underline"></div>
                    <p class="section-subtitle">My Recent Work</p>
                </div>
                <div class="portfolio-filters">
                    <button class="filter-btn active" data-filter="all">All</button>
                    <button class="filter-btn" data-filter="web">Web</button>
                    <button class="filter-btn" data-filter="mobile">Mobile</button>
                    <button class="filter-btn" data-filter="design">Design</button>
                </div>
                <div class="portfolio-grid">
                    <div class="portfolio-item" data-category="web">
                        <div class="portfolio-img">
                            <i class="fas fa-shopping-cart"></i>
                        </div>
                        <div class="portfolio-info">
                            <h3>E-Commerce Platform</h3>
                            <p>Modern online shopping experience</p>
                            <div class="portfolio-tags">
                                <span>React</span>
                                <span>Node.js</span>
                                <span>MongoDB</span>
                            </div>
                        </div>
                    </div>
                    <div class="portfolio-item" data-category="mobile">
                        <div class="portfolio-img">
                            <i class="fas fa-heartbeat"></i>
                        </div>
                        <div class="portfolio-info">
                            <h3>Fitness Tracker App</h3>
                            <p>Track your health goals</p>
                            <div class="portfolio-tags">
                                <span>React Native</span>
                                <span>Firebase</span>
                            </div>
                        </div>
                    </div>
                    <div class="portfolio-item" data-category="design">
                        <div class="portfolio-img">
                            <i class="fas fa-palette"></i>
                        </div>
                        <div class="portfolio-info">
                            <h3>Brand Identity</h3>
                            <p>Complete brand redesign</p>
                            <div class="portfolio-tags">
                                <span>Figma</span>
                                <span>Adobe XD</span>
                            </div>
                        </div>
                    </div>
                    <div class="portfolio-item" data-category="web">
                        <div class="portfolio-img">
                            <i class="fas fa-blog"></i>
                        </div>
                        <div class="portfolio-info">
                            <h3>Content Management</h3>
                            <p>Dynamic blog platform</p>
                            <div class="portfolio-tags">
                                <span>Vue.js</span>
                                <span>Strapi</span>
                            </div>
                        </div>
                    </div>
                    <div class="portfolio-item" data-category="mobile">
                        <div class="portfolio-img">
                            <i class="fas fa-utensils"></i>
                        </div>
                        <div class="portfolio-info">
                            <h3>Food Delivery App</h3>
                            <p>Order food from anywhere</p>
                            <div class="portfolio-tags">
                                <span>Flutter</span>
                                <span>GraphQL</span>
                            </div>
                        </div>
                    </div>
                    <div class="portfolio-item" data-category="design">
                        <div class="portfolio-img">
                            <i class="fas fa-pen-nib"></i>
                        </div>
                        <div class="portfolio-info">
                            <h3>Dashboard UI Kit</h3>
                            <p>Modern admin interface</p>
                            <div class="portfolio-tags">
                                <span>Sketch</span>
                                <span>Tailwind</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Skills Section -->
        <section id="skills" class="skills">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">Skills</h2>
                    <div class="title-underline"></div>
                    <p class="section-subtitle">My Expertise</p>
                </div>
                <div class="skills-content">
                    <div class="skills-left">
                        <h3>Technical Skills</h3>
                        <p>I constantly learn and adapt to new technologies to deliver the best solutions.</p>
                        <div class="skill-bars">
                            <div class="skill-bar">
                                <div class="skill-info">
                                    <span>JavaScript / TypeScript</span>
                                    <span class="skill-percentage">95%</span>
                                </div>
                                <div class="skill-progress">
                                    <div class="skill-fill" data-width="95"></div>
                                </div>
                            </div>
                            <div class="skill-bar">
                                <div class="skill-info">
                                    <span>React / Vue / Angular</span>
                                    <span class="skill-percentage">90%</span>
                                </div>
                                <div class="skill-progress">
                                    <div class="skill-fill" data-width="90"></div>
                                </div>
                            </div>
                            <div class="skill-bar">
                                <div class="skill-info">
                                    <span>Node.js / Express</span>
                                    <span class="skill-percentage">88%</span>
                                </div>
                                <div class="skill-progress">
                                    <div class="skill-fill" data-width="88"></div>
                                </div>
                            </div>
                            <div class="skill-bar">
                                <div class="skill-info">
                                    <span>UI/UX Design</span>
                                    <span class="skill-percentage">85%</span>
                                </div>
                                <div class="skill-progress">
                                    <div class="skill-fill" data-width="85"></div>
                                </div>
                            </div>
                            <div class="skill-bar">
                                <div class="skill-info">
                                    <span>Database Management</span>
                                    <span class="skill-percentage">82%</span>
                                </div>
                                <div class="skill-progress">
                                    <div class="skill-fill" data-width="82"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="skills-right">
                        <h3>Tools & Technologies</h3>
                        <div class="tech-stack">
                            <div class="tech-item">
                                <i class="fab fa-html5"></i>
                                <span>HTML5</span>
                            </div>
                            <div class="tech-item">
                                <i class="fab fa-css3-alt"></i>
                                <span>CSS3</span>
                            </div>
                            <div class="tech-item">
                                <i class="fab fa-js"></i>
                                <span>JavaScript</span>
                            </div>
                            <div class="tech-item">
                                <i class="fab fa-react"></i>
                                <span>React</span>
                            </div>
                            <div class="tech-item">
                                <i class="fab fa-vuejs"></i>
                                <span>Vue.js</span>
                            </div>
                            <div class="tech-item">
                                <i class="fab fa-node-js"></i>
                                <span>Node.js</span>
                            </div>
                            <div class="tech-item">
                                <i class="fab fa-python"></i>
                                <span>Python</span>
                            </div>
                            <div class="tech-item">
                                <i class="fab fa-git-alt"></i>
                                <span>Git</span>
                            </div>
                            <div class="tech-item">
                                <i class="fab fa-docker"></i>
                                <span>Docker</span>
                            </div>
                            <div class="tech-item">
                                <i class="fab fa-figma"></i>
                                <span>Figma</span>
                            </div>
                            <div class="tech-item">
                                <i class="fab fa-aws"></i>
                                <span>AWS</span>
                            </div>
                            <div class="tech-item">
                                <i class="fas fa-database"></i>
                                <span>MongoDB</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials Section -->
        <section id="testimonials" class="testimonials">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">Testimonials</h2>
                    <div class="title-underline"></div>
                    <p class="section-subtitle">What Clients Say</p>
                </div>
                <div class="testimonials-slider">
                    <div class="testimonial-item active">
                        <div class="testimonial-content">
                            <div class="quote-icon">
                                <i class="fas fa-quote-left"></i>
                            </div>
                            <p>"FlexVision delivered an outstanding website that exceeded our expectations. Their attention to detail and creative approach made the entire process smooth and enjoyable."</p>
                            <div class="testimonial-author">
                                <div class="author-avatar">
                                    <i class="fas fa-user-tie"></i>
                                </div>
                                <div class="author-info">
                                    <h4>John Anderson</h4>
                                    <span>CEO, TechCorp</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="testimonial-item">
                        <div class="testimonial-content">
                            <div class="quote-icon">
                                <i class="fas fa-quote-left"></i>
                            </div>
                            <p>"Working with FlexVision was a game-changer for our business. They transformed our outdated site into a modern, responsive platform that our customers love."</p>
                            <div class="testimonial-author">
                                <div class="author-avatar">
                                    <i class="fas fa-user"></i>
                                </div>
                                <div class="author-info">
                                    <h4>Sarah Mitchell</h4>
                                    <span>Marketing Director, StartupHub</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="testimonial-item">
                        <div class="testimonial-content">
                            <div class="quote-icon">
                                <i class="fas fa-quote-left"></i>
                            </div>
                            <p>"Exceptional work! FlexVision's expertise in both design and development is evident in every pixel. Highly recommended for anyone seeking quality and professionalism."</p>
                            <div class="testimonial-author">
                                <div class="author-avatar">
                                    <i class="fas fa-user-circle"></i>
                                </div>
                                <div class="author-info">
                                    <h4>Michael Chen</h4>
                                    <span>Founder, DesignStudio</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="testimonial-controls">
                    <button class="testimonial-btn prev-btn"><i class="fas fa-chevron-left"></i></button>
                    <button class="testimonial-btn next-btn"><i class="fas fa-chevron-right"></i></button>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section id="contact" class="contact">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">Get In Touch</h2>
                    <div class="title-underline"></div>
                    <p class="section-subtitle">Let's Work Together</p>
                </div>
                <div class="contact-content">
                    <div class="contact-info">
                        <h3>Contact Information</h3>
                        <p>Feel free to reach out for collaborations or just a friendly hello!</p>
                        <div class="contact-items">
                            <div class="contact-item">
                                <div class="contact-icon">
                                    <i class="fas fa-envelope"></i>
                                </div>
                                <div class="contact-details">
                                    <h4>Email</h4>
                                    <p>hello@flexvision.dev</p>
                                </div>
                            </div>
                            <div class="contact-item">
                                <div class="contact-icon">
                                    <i class="fas fa-phone"></i>
                                </div>
                                <div class="contact-details">
                                    <h4>Phone</h4>
                                    <p>+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div class="contact-item">
                                <div class="contact-icon">
                                    <i class="fas fa-map-marker-alt"></i>
                                </div>
                                <div class="contact-details">
                                    <h4>Location</h4>
                                    <p>San Francisco, CA</p>
                                </div>
                            </div>
                        </div>
                        <div class="social-links">
                            <a href="#" class="social-link"><i class="fab fa-github"></i></a>
                            <a href="#" class="social-link"><i class="fab fa-linkedin"></i></a>
                            <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
                            <a href="#" class="social-link"><i class="fab fa-dribbble"></i></a>
                        </div>
                    </div>
                    <div class="contact-form-wrapper">
                        <form id="contact-form" class="contact-form">
                            <div class="form-group">
                                <input type="text" id="name" name="name" placeholder="Your Name" required>
                            </div>
                            <div class="form-group">
                                <input type="email" id="email" name="email" placeholder="Your Email" required>
                            </div>
                            <div class="form-group">
                                <textarea id="message" name="message" rows="5" placeholder="Your Message" required></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary btn-submit">
                                <span>Send Message</span>
                                <i class="fas fa-paper-plane"></i>
                            </button>
                            <div id="form-message" class="form-message"></div>
                        </form>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="footer">
            <div class="container">
                <div class="footer-content">
                    <div class="footer-logo">
                        <span class="logo-flex">Flex</span><span class="logo-vision">Vision</span>
                    </div>
                    <p>&copy; 2024 FlexVision. All rights reserved.</p>
                    <div class="footer-links">
                        <a href="#home">Home</a>
                        <a href="#about">About</a>
                        <a href="#services">Services</a>
                        <a href="#portfolio">Portfolio</a>
                        <a href="#contact">Contact</a>
                    </div>
                </div>
            </div>
        </footer>

        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
        <script src="/static/app.js"></script>
    </body>
    </html>
  `)
})

export default app
