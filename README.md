# Restaurant Management System

A full-featured restaurant management system that combines a multilingual customer ordering application with role-based staff management, real-time order processing, and menu administration.

<p align="center">
  <img src="docs/waiter-panel.gif" alt="Waiter Order Management" width="280">
  &nbsp;&nbsp;&nbsp;
  <img src="docs/admin-panel.gif" alt="Product Management" width="280">
</p>

## About

Restaurant Management System is an extended version of the Restaurant Ordering App, created to simulate the development of a commercial restaurant management system.

The application combines a multilingual customer ordering system with dedicated interfaces for administrators, waiters, and kitchen staff. Customers can prepare and submit their orders directly from their table, while employees manage incoming orders, update their statuses, maintain the menu, and administer user accounts within a single application.

Instead of redesigning the existing data structure, the project extends the original product model while maintaining compatibility with previously created products. This approach reflects how commercial applications evolve over time without breaking existing data.

Orders are stored on a JSON Server backend and automatically synchronized across staff panels using 3-second polling, allowing waiters and kitchen staff to work with continuously updated order information.

## Features

### Authentication & Roles

- Role-based authentication
- Three user roles: Administrator, Waiter, and Chef
- Personal account management for every employee

### Customer Ordering

- Complete multilingual customer ordering application
- Order submission from the customer's table
- Optional order translation into Polish
- Customer notes attached to orders

### Order Workflow

- Automatic order synchronization using 3-second polling
- Multi-stage order workflow
- Separate waiter and kitchen preparation statuses
- Customer and waiter notes
- Status filtering
- Order history with status timeline
- Order cancellation

### Product Management

- Create and maintain multilingual menu items
- Manage product names, descriptions, and short descriptions in five languages
- Manage product options and their translations in five languages
- Configure pricing, categories, badges, and popular products
- Configure products that require a customization popup before being added to the cart
- Hide products without deleting them

### User Management

- Create administrator and staff accounts
- Edit user information and credentials
- Assign user roles

## Screenshots

### Login

<p align="center">
  <img src="docs/screenshots/login.jpeg" alt="Staff login screen" width="280">
</p>

Staff login screen.

### Administrator Dashboard

<p align="center">
  <img src="docs/screenshots/admin-menu.jpeg" alt="Administrator dashboard" width="280">
</p>

Central panel for managing products and users.

### Product Management

<p align="center">
  <img src="docs/screenshots/product-edit.jpeg" alt="Product management" width="280">
</p>

Edit multilingual products, translations, options and visibility.

### Waiter Panel

<p align="center">
  <img src="docs/screenshots/waiter-panel-tablet.jpeg" alt="Waiter panel" width="800">
</p>

Monitor incoming orders, update statuses and communicate with the kitchen.

### Kitchen Panel

<p align="center">
  <img src="docs/screenshots/chef-panel.jpeg" alt="Kitchen panel" width="280">
</p>

Simplified interface focused on food preparation.

### Order History

<p align="center">
  <img src="docs/screenshots/order-history.jpeg" alt="Order history" width="280">
</p>

Complete timeline of status changes for every order.

## Tech Stack

- Angular 19
- TypeScript
- HTML5
- CSS3
- Angular Signals
- RxJS
- Reactive Forms
- Angular Router
- Standalone Components
- Angular Material
- ngx-translate
- HttpClient
- JSON Server
- LocalStorage

## Installation

Clone the repository:

```bash
git clone https://github.com/michalfras/aspri-management-system.git
```

```bash
cd aspri-management-system
```

Install dependencies:

```bash
npm install
```

Start the JSON Server backend:

```bash
npm run backend
```

Start the Angular development server:

```bash
ng serve --host 0.0.0.0
```

Open the application in your browser:

http://localhost:4200/?access=N7vQ2xLp8MzK4RwHc9

> **Note:** This application follows a mobile-first design and provides the best experience when tested on a smartphone.

## Demo Accounts

Use the following accounts to explore different parts of the application.

| Role          | Login  | Password  |
| ------------- | ------ | --------- |
| Administrator | admin  | admin     |
| Waiter        | waiter | waiter123 |
| Chef          | chef   | chef123   |

## Related Project

### Restaurant Ordering App

The customer-facing version of this project, currently used in a real restaurant.

It includes a live online demo that can be accessed directly in the browser or by scanning a QR code, simulating the real restaurant experience.

https://github.com/michalfras/aspri-menu
