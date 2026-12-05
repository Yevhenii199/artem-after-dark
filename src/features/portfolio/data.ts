export const profile = {
  name: 'Artem Shyianov',
  email: 'artem.shyianov@gmail.com',
  linkedin: 'https://www.linkedin.com/in/artiom-sh/',
  github: 'https://github.com/artemshyianov',
  location: 'Warsaw, Poland',
  workPreference: 'Remote only',
};

export const cv = {
  path: '/downloads/artem-shyianov-cv.pdf',
  filename: 'Artem-Shyianov-CV.pdf',
  label: 'Download CV',
};

export const metrics = [
  { value: '11+', unit: 'years', label: 'Production iOS & macOS engineering', detail: 'From architecture to App Store' },
  { value: '99.98', unit: '%', label: 'Crash-free users in production', detail: 'Reliability, without compromise' },
  { value: '~80', unit: '%', label: 'UIKit codebase migrated to SwiftUI', detail: 'Swift Concurrency & Combine' },
  { value: '73', unit: '%', label: 'Unit test coverage achieved', detail: 'Alongside E2E & UI test suites' },
];

export const experience = [
  {
    date: 'Oct 2025 — Present', title: 'Senior iOS Engineer', domain: 'Consumer Media, Smart Utility & AI Image Processing', current: true,
    summary: 'Modernizing the platform. Owning the entire delivery.',
    points: ['Migrated ~80% of a UIKit codebase to SwiftUI with Swift Concurrency and Combine; adopted modern interface styling and app extensions.', 'Built subscription and paywall infrastructure, A/B testing, feature flags, product analytics, and AdMob monetization.', 'Maintained 99.98% crash-free stability. Integrated local network device control and image processing / AI pipelines; owned delivery through App Store release.'],
    tags: ['SwiftUI', 'Swift Concurrency', 'StoreKit', 'RevenueCat', 'Superwall', 'CoreML'],
  },
  {
    date: 'Aug 2018 — Jan 2025', title: 'Senior iOS Engineer', domain: 'High-Scale Marketplace, Search & Discovery', current: false,
    summary: 'Multi-million-user scale. Measurable engineering quality.',
    points: ['Led iOS work across search, discovery, and loyalty / rewards. Built complex filtering, caching, and large-scale data sync; evolved reusable core SDKs and modular architecture.', 'Integrated SwiftUI into UIKit and migrated Objective-C modules to Swift. Improved VoiceOver, Dynamic Type, and Light / Dark mode accessibility.', 'Achieved 73% unit test coverage with E2E and UI suites. Established Datadog / New Relic alerts and SLOs, and mentored engineers.'],
    tags: ['Modular Architecture', 'UIKit → SwiftUI', 'XCTest', 'Accessibility', 'Observability'],
  },
  {
    date: 'Mar 2017 — Aug 2018', title: 'Senior iOS Developer', domain: 'Real-Time Financial Content & Ad SDKs', current: false,
    summary: 'Reliable real-time content. A high-FPS reading experience.',
    points: ['Refactored legacy code, improved push notification reliability, and engineered a reusable multi-SDK ad integration layer and high-FPS article reading experience.', 'Managed Fastlane and CI pipelines across GitLab, Jenkins, and Apple Cloud. Conducted technical interviews and mentored developers.'],
    tags: ['Performance', 'Push Notifications', 'Ad SDKs', 'Fastlane', 'CI/CD'],
  },
  {
    date: 'Jul 2015 — Mar 2017', title: 'Lead iOS Developer', domain: 'Reusable Platforms, SDKs & Studio Delivery', current: false,
    summary: 'Reusable foundations. Stronger engineering teams.',
    points: ['Architected reusable white-label application foundations and SDKs for push notifications and advertising.', 'Authored technical specifications and documentation, transitioned frame layouts to Auto Layout, established team workflows, and mentored developers.'],
    tags: ['SDK Development', 'Auto Layout', 'Technical Leadership'],
  },
  {
    date: 'May 2013 — Jul 2015', title: 'Senior iOS Developer', domain: 'Health & Financial Applications', current: false,
    summary: 'Turning complex data into intuitive product experiences.',
    points: ['Improved caching and architectural patterns; built interactive data visualizations and financial / utility flows.', 'Partnered with product design and leadership to make pragmatic technical trade-offs.'],
    tags: ['Caching', 'Data Visualization', 'Product Engineering'],
  },
  {
    date: 'Jan 2011 — May 2013', title: 'Middle / Senior iOS Developer', domain: 'Early Production Engineering', current: false,
    summary: 'Production applications, built from the ground up.',
    points: ['Built production iOS apps across data-driven, real-time, and graphics / media domains using Objective-C, Core Data, reactive and concurrent patterns, and early SDK tooling.'],
    tags: ['Objective-C', 'Core Data', 'Concurrency', 'Media'],
  },
];

export const skillGroups = [
  { id: 'apple', title: 'Languages & Apple frameworks', short: 'Apple ecosystem', skills: ['Swift', 'Objective-C', 'SwiftUI', 'UIKit', 'Combine', 'Swift Concurrency (async/await)', 'Core Data', 'SwiftData', 'Core Image (CIImage)', 'CoreML', 'App Extensions', 'MapKit', 'Google Maps', 'Push Notifications', 'Keychain', 'Background Tasks', 'Localization'] },
  { id: 'architecture', title: 'Architecture & patterns', short: 'Architecture', skills: ['MVVM', 'Coordinator', 'MVP', 'MVC', 'Modularization (Swift Packages)', 'Dependency Injection', 'Multithreading', 'Protocol-Oriented Programming'] },
  { id: 'growth', title: 'Monetization, growth & analytics', short: 'Growth & reliability', skills: ['StoreKit', 'RevenueCat', 'Superwall', 'Paywall Funnels', 'Feature Flagging', 'A/B Testing', 'Google AdMob', 'Datadog', 'New Relic', 'Amplitude', 'Google Analytics', 'Firebase', 'Taplytics', 'Clickstream', 'Flurry'] },
  { id: 'delivery', title: 'Networking, tooling & CI/CD', short: 'Tooling & delivery', skills: ['REST APIs', 'WebSockets', 'JSON', 'Firebase Auth & Remote Config', 'Large-Scale Data Sync', 'Xcode', 'Instruments', 'SPM', 'CocoaPods', 'Carthage', 'Fastlane', 'SwiftLint', 'XCTest', 'Swift Testing', 'XCUITest', 'Snapshot Testing', 'Nimble', 'GitHub Actions', 'Jenkins', 'TeamCity', 'GitLab CI', 'Apple Cloud', 'TestFlight', 'App Store Connect', 'Postman', 'ProxyMan', 'Agile/Scrum', 'Jira', 'AI-Assisted Development'] },
];

export function filterSkills(category: string, query: string) {
  return skillGroups.filter(group => category === 'all' || group.id === category)
    .map(group => ({ ...group, skills: group.skills.filter(skill => skill.toLowerCase().includes(query.trim().toLowerCase())) }))
    .filter(group => group.skills.length > 0);
}