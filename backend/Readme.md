# Express + Prisma + TypeScript + React Authentication App

This project is a full-stack application using **Express**, **Prisma**, **TypeScript**, and **React**, with features like **user registration, login, role-based access**, and **API documentation using Swagger**.  

---

## Table of Contents

- [Features](#features)  
- [Technologies](#technologies)  
- [Setup](#setup)  
- [Environment Variables](#environment-variables)  
- [API Documentation](#api-documentation)  
- [Frontend](#frontend)  
- [Authentication & Roles](#authentication--roles)  
- [Rate Limiting](#rate-limiting)  
- [License](#license)  

---

## Features

- User registration with role (`user` or `admin`)  
- User login with JWT authentication  
- Role-based access control (Admin-only routes)  
- API documentation using Swagger (OpenAPI 3.0)  
- Frontend forms for login and registration using React + TypeScript  
- Input validation using Zod  
- Password hashing with bcrypt  

---

## Technologies

- **Backend:** Node.js, Express, TypeScript  
- **Database:** PostgreSQL (via Prisma ORM)  
- **Frontend:** React, TypeScript, Tailwind CSS  
- **Authentication:** JWT  
- **Validation:** Zod  
- **Documentation:** Swagger / swagger-jsdoc  

---

## Setup

1. **Clone the repository**

```bash
git clone <repo_url>
cd <repo_folder>
