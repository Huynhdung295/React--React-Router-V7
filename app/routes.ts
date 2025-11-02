/**
 * @fileoverview Comprehensive routing configuration demonstrating all React Router v7 patterns
 * This file serves as the single source of truth for the entire application's routing structure
 * 
 * @author Senior Developer
 * @version 1.0.0
 */

import {
  type RouteConfig,
  index,
  layout,
  prefix,
  route,
} from "@react-router/dev/routes";

/**
 * Main routing configuration showcasing all React Router patterns:
 * - Basic routes
 * - Nested routes with layouts
 * - Dynamic parameters (:param)
 * - Optional parameters (:param?)
 * - Splat routes (*)
 * - Pathless routes
 * - Protected routes with auth guards
 * - Prefixed route groups
 * - Index routes
 * - Catch-all routes
 */
export default [
  // ==================== HOME & BASIC ROUTES ====================
  
  /** Home page - renders at "/" */
  index("routes/home.tsx"),
  
  /** Simple static route */
  route("about", "routes/about.tsx"),
  route("contact", "routes/contact.tsx"),
  
  // ==================== AUTHENTICATION LAYOUT ====================
  
  /** 
   * Auth layout - provides common UI for auth pages
   * No URL segment added, just UI nesting
   */
  layout("layouts/AuthLayout.tsx", [
    route("login", "routes/auth/login.tsx"),
    route("register", "routes/auth/register.tsx"),
    route("forgot-password", "routes/auth/forgot-password.tsx"),
  ]),
  
  // ==================== PROTECTED ROUTES WITH AUTH GUARD ====================
  
  /**
   * Protected layout - all nested routes require authentication
   * Uses loader to check auth status and redirect if needed
   */
  layout("layouts/ProtectedLayout.tsx", [
    // Dashboard with nested routes
    route("dashboard", "routes/dashboard/layout.tsx", [
      index("routes/dashboard/overview.tsx"), // /dashboard
      route("analytics", "routes/dashboard/analytics.tsx"), // /dashboard/analytics
      route("settings", "routes/dashboard/settings.tsx"), // /dashboard/settings
      
      // Nested settings with sub-routes
      route("profile", "routes/dashboard/profile/layout.tsx", [
        index("routes/dashboard/profile/personal.tsx"), // /dashboard/profile
        route("security", "routes/dashboard/profile/security.tsx"), // /dashboard/profile/security
        route("preferences", "routes/dashboard/profile/preferences.tsx"), // /dashboard/profile/preferences
      ]),
    ]),
    
    // User management
    route("users", "routes/users/layout.tsx", [
      index("routes/users/list.tsx"), // /users
      route("create", "routes/users/create.tsx"), // /users/create
      route(":userId", "routes/users/details.tsx"), // /users/123
      route(":userId/edit", "routes/users/edit.tsx"), // /users/123/edit
    ]),
  ]),
  
  // ==================== MULTI-LANGUAGE SUPPORT ====================
  
  /**
   * Optional language parameter - supports both /products and /vi/products
   * Demonstrates optional parameters (:lang?)
   */
  route(":lang?/products", "routes/products/layout.tsx", [
    index("routes/products/list.tsx"), // /products or /vi/products
    route("categories/:categoryId", "routes/products/category.tsx"), // /products/categories/electronics
    route(":productId", "routes/products/details.tsx"), // /products/123 or /vi/products/123
    route(":productId/reviews", "routes/products/reviews.tsx"), // /products/123/reviews
  ]),
  
  // ==================== ADMIN SECTION WITH PREFIX ====================
  
  /**
   * Admin routes grouped with prefix for cleaner organization
   * All routes will have /admin prefix
   */
  ...prefix("admin", [
    index("routes/admin/dashboard.tsx"), // /admin
    route("users", "routes/admin/users.tsx"), // /admin/users
    route("products", "routes/admin/products.tsx"), // /admin/products
    route("orders", "routes/admin/orders.tsx"), // /admin/orders
    route("analytics", "routes/admin/analytics.tsx"), // /admin/analytics
    
    // Nested admin routes with multiple parameters
    route("stores/:storeId/products/:productId", "routes/admin/store-product.tsx"), // /admin/stores/123/products/456
  ]),
  
  // ==================== BLOG WITH DYNAMIC ROUTING ====================
  
  /**
   * Blog section demonstrating various parameter patterns
   */
  route("blog", "routes/blog/layout.tsx", [
    index("routes/blog/home.tsx"), // /blog
    route("categories", "routes/blog/categories.tsx"), // /blog/categories
    route("category/:slug", "routes/blog/category.tsx"), // /blog/category/technology
    route("post/:slug", "routes/blog/post.tsx"), // /blog/post/my-first-post
    route("author/:authorId", "routes/blog/author.tsx"), // /blog/author/john-doe
    
    // Optional edit mode for posts
    route("post/:slug/edit?", "routes/blog/post-edit.tsx"), // /blog/post/my-post or /blog/post/my-post/edit
  ]),
  
  // ==================== FILE EXPLORER WITH SPLAT ROUTES ====================
  
  /**
   * File explorer demonstrating splat routes (*)
   * Captures everything after /files/ as a single parameter
   */
  route("files", "routes/files/layout.tsx", [
    index("routes/files/root.tsx"), // /files
    route("*", "routes/files/explorer.tsx"), // /files/documents/project/file.pdf
  ]),
  
  // ==================== TEAMS WITH COMPLEX NESTING ====================
  
  /**
   * Teams section with deep nesting and multiple parameters
   */
  route("teams", "routes/teams/layout.tsx", [
    index("routes/teams/list.tsx"), // /teams
    route("create", "routes/teams/create.tsx"), // /teams/create
    
    // Team details with nested resources
    route(":teamId", "routes/teams/details/layout.tsx", [
      index("routes/teams/details/overview.tsx"), // /teams/123
      route("members", "routes/teams/details/members.tsx"), // /teams/123/members
      route("projects", "routes/teams/details/projects.tsx"), // /teams/123/projects
      route("settings", "routes/teams/details/settings.tsx"), // /teams/123/settings
      
      // Project within team
      route("projects/:projectId", "routes/teams/projects/layout.tsx", [
        index("routes/teams/projects/overview.tsx"), // /teams/123/projects/456
        route("tasks", "routes/teams/projects/tasks.tsx"), // /teams/123/projects/456/tasks
        route("files", "routes/teams/projects/files.tsx"), // /teams/123/projects/456/files
        route("settings", "routes/teams/projects/settings.tsx"), // /teams/123/projects/456/settings
      ]),
    ]),
  ]),
  
  // ==================== PATHLESS ROUTES FOR GROUPING ====================
  
  /**
   * API routes group - demonstrates pathless routes
   * Groups related routes without creating a layout component
   */
  route("api/docs", "routes/api/docs.tsx"), // /api/docs
  route("api/playground", "routes/api/playground.tsx"), // /api/playground
  route("api/status", "routes/api/status.tsx"), // /api/status
  
  // ==================== MARKETING LAYOUT ====================
  
  /**
   * Marketing pages with shared layout but no URL nesting
   * Demonstrates layout without path segments
   */
  layout("layouts/MarketingLayout.tsx", [
    route("pricing", "routes/marketing/pricing.tsx"),
    route("features", "routes/marketing/features.tsx"),
    route("testimonials", "routes/marketing/testimonials.tsx"),
  ]),
  
  // ==================== CATCH-ALL & 404 ====================
  
  /**
   * Dynamic content from CMS - catches any unmatched URLs
   * Should be placed before the 404 route
   */
  route("*", "routes/dynamic-page.tsx"),
  
] satisfies RouteConfig;
