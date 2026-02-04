/**
 * Production configuration for Dependency Injection
 *
 * This file aggregates all domain configurations.
 * Each domain has its own DI configuration in domains/<domain>/di/
 */

import { configureDogsDependencies } from "../domains/dogs/di/dogs.di"
// Import future domains here:
// import { configureUsersDependencies } from '../domains/users/di/users.di'
// import { configurePostsDependencies } from '../domains/posts/di/posts.di'

export function configureDependencies() {
  // Configure each domain
  configureDogsDependencies()

  // Future domains:
  // configureUsersDependencies()
  // configurePostsDependencies()
}

