(function () {
    'use strict';
  
    const app = angular.module('fistCraftApp', ['ngRoute']);
  
    /* =========================================================
       SPA Route Configuration
       ========================================================= */
    app.config(['$routeProvider', function ($routeProvider) {
      $routeProvider
        .when('/', {
          templateUrl: 'home.html',
          controller: 'HomeController'
        })
        .when('/problem', {
          templateUrl: 'problem.html',
          controller: 'ContentController'
        })
        .when('/fist-model', {
          templateUrl: 'fist-model.html',
          controller: 'FistModelController'
        })
        .when('/openfist', {
          templateUrl: 'openfist.html',
          controller: 'ContentController'
        })
        .when('/future-scope', {
          templateUrl: 'future-scope.html',
          controller: 'ContentController'
        })
        .otherwise({
          redirectTo: '/'
        });
    }]);
  
    /* =========================================================
       Inline Templates ($templateCache so it runs seamlessly
       without CORS issues on local file:// or any static server)
       ========================================================= */
    app.run(['$templateCache', function ($templateCache) {
  
      // 1. HOME VIEW
      $templateCache.put('home.html', `
        <div class="page-view">
          <section class="hero">
            <div class="container hero-grid">
              <div>
                <span class="badge">Career Navigation Framework</span>
                <h1>Craft Your Future with Clarity &amp; <span>Purpose</span></h1>
                <p class="hero-lead">
                  FistCraft bridges the gap between career uncertainty and goal achievement using our 5-step transformative FIST Model and the free, accessible OpenFIST platform.
                </p>
                <div class="hero-actions">
                  <a href="#!/fist-model" class="btn btn-primary">Explore the FIST Model</a>
                  <a href="#!/openfist" class="btn btn-outline">Discover OpenFIST</a>
                </div>
              </div>
              <div class="hero-visual">
                <img src="fistCraftLogo.jpg" alt="FistCraft Pyramid: Explore, Plan, Learn, Connect, Act" />
              </div>
            </div>
          </section>
  
          <section class="section">
            <div class="container">
              <div class="section-header">
                <span class="badge badge-navy">Why FistCraft</span>
                <h2>From Career Confusion to Structured Execution</h2>
                <p>A unified ecosystem built to guide aspirants from initial discovery all the way to measurable career outcomes.</p>
              </div>
  
              <div class="grid-3">
                <div class="card">
                  <div class="card-icon navy">01</div>
                  <h3>The Challenge</h3>
                  <p>Limited awareness and external pressures push aspirants onto mismatched career paths, resulting in frustration and stalled growth.</p>
                  <p style="margin-top:1rem;"><a href="#!/problem" style="color:var(--orange-500);font-weight:700;">Read Problem Statement &rarr;</a></p>
                </div>
  
                <div class="card">
                  <div class="card-icon">02</div>
                  <h3>The FIST Model</h3>
                  <p>A structured 5-pillar framework—Explore, Plan, Learn, Connect, and Act (Achieve)—engineered for sustainable personal and professional progress.</p>
                  <p style="margin-top:1rem;"><a href="#!/fist-model" style="color:var(--orange-500);font-weight:700;">Explore 5 Pillars &rarr;</a></p>
                </div>
  
                <div class="card">
                  <div class="card-icon navy">03</div>
                  <h3>OpenFIST &amp; Scale</h3>
                  <p>A free, open-access platform bringing the FIST framework to everyone, built to scale seamlessly across any domain or industry.</p>
                  <p style="margin-top:1rem;"><a href="#!/openfist" style="color:var(--orange-500);font-weight:700;">View OpenFIST Features &rarr;</a></p>
                </div>
              </div>
            </div>
          </section>
        </div>
      `);
  
      // 2. PROBLEM STATEMENT VIEW
      $templateCache.put('problem.html', `
        <div class="page-view section">
          <div class="container">
            <div class="section-header">
              <span class="badge">Problem Statement</span>
              <h2>Why Career Aspirants Struggle Today</h2>
              <p>Understanding the root causes of career misalignment and execution gaps.</p>
            </div>
  
            <div class="problem-highlight">
              <blockquote>
                “Career aspirants often struggle to choose a path due to limited awareness, lack of guidance, and external pressures. Many end up on the wrong path, only realizing later that it's not what they enjoy. Additionally, they face challenges in achieving their goals, unable to collaborate or create a clear plan for success. This leaves them feeling uncertain and frustrated.”
              </blockquote>
            </div>
  
            <div class="grid-2">
              <div class="card" ng-repeat="pain in painPoints">
                <div class="card-icon" ng-class="{'navy': $index % 2 === 1}">{{$index + 1}}</div>
                <h3>{{pain.title}}</h3>
                <p>{{pain.description}}</p>
              </div>
            </div>
  
            <div style="text-align:center; margin-top:3rem;">
              <a href="#!/fist-model" class="btn btn-primary">See How the FIST Model Solves This &rarr;</a>
            </div>
          </div>
        </div>
      `);
  
      // 3. FIST MODEL VIEW (Interactive Pyramid Explorer)
      $templateCache.put('fist-model.html', `
        <div class="page-view section">
          <div class="container">
            <div class="section-header">
              <span class="badge">Transformative Framework</span>
              <h2>The 5-Step FIST Model</h2>
              <p>The FIST Model is a transformative framework designed to help individuals navigate their personal and professional journeys, guiding them towards growth and success.</p>
            </div>
  
            <div class="fist-layout">
              <!-- Visual Pyramid Selector (Ordered top-to-bottom like the logo) -->
              <div>
                <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:0.75rem; font-weight:600;">
                  Click any tier of the FIST pyramid to inspect details:
                </p>
                <div class="pyramid-stack">
                  <div class="pyramid-tier"
                       ng-repeat="step in pyramidOrder"
                       ng-class="[step.themeClass, {'selected': selectedStep.id === step.id}]"
                       ng-click="selectStep(step)">
                    <span>Step {{step.id}}: {{step.name}}</span>
                    <span>&rarr;</span>
                  </div>
                </div>
              </div>
  
              <!-- Active Step Detail Card -->
              <div class="tier-detail-box">
                <span class="tier-step-num">Pillar 0{{selectedStep.id}} of 05</span>
                <h3>{{selectedStep.name}}</h3>
                <p style="font-size:1.08rem; color:var(--text-main);">{{selectedStep.summary}}</p>
                <ul class="tier-highlights">
                  <li ng-repeat="point in selectedStep.highlights">{{point}}</li>
                </ul>
                <div style="margin-top:2rem;">
                  <a href="#!/openfist" class="btn btn-primary">Experience in OpenFIST</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      `);
  
      // 4. OPENFIST PLATFORM VIEW
      $templateCache.put('openfist.html', `
        <div class="page-view section">
          <div class="container">
            <div class="section-header">
              <span class="badge">Free &amp; Open Platform</span>
              <h2>OpenFIST Platform Capabilities</h2>
              <p>OpenFIST aims to provide users with a free, open platform that gives them access to the five-step FIST model to support their goal achievement.</p>
            </div>
  
            <div class="grid-3">
              <div class="card" ng-repeat="feat in openFistFeatures">
                <div class="card-icon" ng-class="{'navy': $index % 2 === 0}">{{feat.stepLabel}}</div>
                <h3>{{feat.title}}</h3>
                <p>{{feat.description}}</p>
                <span class="feature-tag">{{feat.scopeNote}}</span>
              </div>
            </div>
  
            <div style="text-align:center; margin-top:3rem;">
              <a href="#!/future-scope" class="btn btn-outline">Explore Future Scope &rarr;</a>
            </div>
          </div>
        </div>
      `);
  
      // 5. FUTURE SCOPE VIEW
      $templateCache.put('future-scope.html', `
        <div class="page-view section">
          <div class="container">
            <div class="section-header">
              <span class="badge badge-navy">Vision &amp; Scalability</span>
              <h2>Future Scope of FistCraft</h2>
              <p>Built for domain-agnostic adaptability and long-term impact across industries.</p>
            </div>
  
            <div class="problem-highlight" style="background: linear-gradient(135deg, var(--navy-900), var(--navy-800));">
              <blockquote>
                “We see immense potential in using this model to help individuals achieve their goals. It is not limited to any specific domain, and with minimal customization, we can scale it to support users across various fields.”
              </blockquote>
            </div>
  
            <div class="grid-3">
              <div class="card" ng-repeat="domain in futureDomains">
                <div class="card-icon">{{domain.code}}</div>
                <h3>{{domain.title}}</h3>
                <p>{{domain.description}}</p>
              </div>
            </div>
          </div>
        </div>
      `);
    }]);
  
    /* =========================================================
       Controllers
       ========================================================= */
    app.controller('MainController', ['$scope', '$location', '$window', function ($scope, $location, $window) {
      $scope.currentYear = new Date().getFullYear();
      $scope.mobileMenuOpen = false;
      $scope.isScrolled = false;
  
      $scope.toggleMobileMenu = function () {
        $scope.mobileMenuOpen = !$scope.mobileMenuOpen;
      };
  
      $scope.closeMobileMenu = function () {
        $scope.mobileMenuOpen = false;
      };
  
      $scope.isActive = function (routePath) {
        return $location.path() === routePath;
      };
  
      angular.element($window).on('scroll', function () {
        const scrolled = $window.scrollY > 20;
        if ($scope.isScrolled !== scrolled) {
          $scope.isScrolled = scrolled;
          $scope.$apply();
        }
      });
    }]);
  
    app.controller('HomeController', ['$scope', function ($scope) {
      // Home specific logic can be extended here
    }]);
  
    app.controller('FistModelController', ['$scope', function ($scope) {
      const steps = [
        {
          id: 1,
          name: 'Explore',
          themeClass: 'navy-tier',
          summary: 'Identify and discover new career paths and opportunities aligned with who you are.',
          highlights: [
            'Uncover emerging roles matched to your natural strengths and interests.',
            'Break free from limited awareness and external peer or societal pressures.',
            'Evaluate real-world career possibilities before committing years of effort.'
          ]
        },
        {
          id: 2,
          name: 'Plan',
          themeClass: 'orange-tier',
          summary: 'Develop a clear roadmap to achieve your goals with structured milestones.',
          highlights: [
            'Turn broad ambitions into step-by-step actionable career plans.',
            'Focus deeply on one clear trajectory at a time without overwhelm.',
            'Establish measurable checkpoints to track steady progress.'
          ]
        },
        {
          id: 3,
          name: 'Learn',
          themeClass: 'orange-tier',
          summary: 'Acquire the essential skills required to succeed in your chosen path.',
          highlights: [
            'Curated access to high-value reference links and learning resources.',
            'Bridge skill gaps efficiently through trusted third-party learning platforms.',
            'Focus on practical competencies demanded by your target path.'
          ]
        },
        {
          id: 4,
          name: 'Connect',
          themeClass: 'orange-tier',
          summary: 'Build meaningful relationships and networks to support your journey.',
          highlights: [
            'Collaborate with peers, mentors, and communities across career portals.',
            'Overcome isolation by sharing insights and accountability.',
            'Expand professional visibility in your chosen domain.'
          ]
        },
        {
          id: 5,
          name: 'Act / Achieve',
          themeClass: 'orange-tier',
          summary: 'Take proactive, actionable steps towards realizing your goals.',
          highlights: [
            'Execute with confidence using resume preparation and job readiness tools.',
            'Convert preparation and learning into tangible career milestones.',
            'Maintain momentum from initial exploration to final achievement.'
          ]
        }
      ];
  
      // Displayed top-to-bottom matching the visual pyramid in the FistCraft logo
      $scope.pyramidOrder = [...steps].reverse();
      $scope.selectedStep = steps[0];
  
      $scope.selectStep = function (step) {
        $scope.selectedStep = step;
      };
    }]);
  
    app.controller('ContentController', ['$scope', function ($scope) {
      $scope.painPoints = [
        {
          title: 'Limited Awareness & External Pressures',
          description: 'Aspirants often make major career decisions without visibility into diverse options, driven instead by societal or peer expectations.'
        },
        {
          title: 'Delayed Realization of Mismatch',
          description: 'Many invest significant time heading down the wrong career path, only discovering later that the work does not align with their interests.'
        },
        {
          title: 'Lack of Structured Planning',
          description: 'Without a clear, step-by-step roadmap, ambitious goals remain abstract and difficult to execute.'
        },
        {
          title: 'Isolation & Frustration',
          description: 'Inability to collaborate with peers or access guided support leaves learners feeling uncertain, stuck, and frustrated.'
        }
      ];
  
      $scope.openFistFeatures = [
        {
          stepLabel: '01 • Explore',
          title: 'Career Opportunity Discovery',
          description: 'Explore career opportunities tailored to your background, skills, and interests using market data trends.',
          scopeNote: 'Data trends up to 3 months old • Limited resources'
        },
        {
          stepLabel: '02 • Plan',
          title: 'Focused Path Planning',
          description: 'Build a structured roadmap for one career path at a time so you can stay focused and execute systematically.',
          scopeNote: 'Single active path • Restricted access'
        },
        {
          stepLabel: '03 • Learn',
          title: 'Curated Learning Gateways',
          description: 'Access structured reference links and build essential skills through integrated third-party learning platforms.',
          scopeNote: 'Third-party platform integration'
        },
        {
          stepLabel: '04 • Connect',
          title: 'Community & Portal Access',
          description: 'Connect and collaborate with fellow aspirants and professionals through curated external portals.',
          scopeNote: 'Multi-portal connectivity'
        },
        {
          stepLabel: '05 • Act',
          title: 'Job Readiness & Action Tools',
          description: 'Utilize resume preparation and job readiness resources to take concrete, proactive steps toward your goals.',
          scopeNote: 'Limited access to core readiness tools'
        }
      ];
  
      $scope.futureDomains = [
        {
          code: 'EDU',
          title: 'Academic & Higher Education',
          description: 'Helping students select majors, research tracks, and skill specializations with minimal framework customization.'
        },
        {
          code: 'TECH',
          title: 'Technology & Creative Industries',
          description: 'Scalable roadmaps for fast-evolving fields where continuous learning, portfolio building, and networking are critical.'
        },
        {
          code: 'ENT',
          title: 'Entrepreneurship & Cross-Domain Growth',
          description: 'Adapting the 5-step FIST workflow to guide founders, career switchers, and professionals across any sector.'
        }
      ];
    }]);
  })();