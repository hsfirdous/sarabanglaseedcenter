# সারাবাংলা এগ্রো (Sarabangla Agro) - Agri Marketplace

An integrated Agri Marketplace Web Application inspired by sarabangla.org, built with Next.js, Tailwind CSS, and MongoDB.

## 🌾 Core Features

1.  **Farmer-to-Customer Marketplace**: Farmers can list products (Vegetables, Grains, Dairy, Fruits) with location and price. Buyers can browse, filter, and order.
2.  **Input Buying System (B2B)**: Suppliers list seeds, fertilizers, and pesticides. Farmers get bulk discounts based on quantity.
3.  **Group Selling System**: Farmers collaborate to reach bulk sale targets for wholesalers.
4.  **Virtual Call Center**: Simplified "Sell via Call" and "Request Callback" features for accessibility.
5.  **Role-Based Dashboards**: Custom interfaces for Farmer, Buyer, Supplier, and Admin.
6.  **Mock Payment UI**: Supports Cash on Delivery, bKash, and Nagad.

## 🧱 Tech Stack

-   **Frontend & Backend**: Next.js 15+ (App Router)
-   **Styling**: Tailwind CSS 4
-   **Database**: MongoDB (Mongoose)
-   **Authentication**: Custom JWT-based Auth
-   **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites
-   Node.js installed
-   Local MongoDB instance (optional, defaults to `mongodb://localhost:27017/sarabangla`)

### Installation

1.  Clone the repository:
    ```bash
    git clone <repo-url>
    cd sarabanglaseedcenter
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up environment variables (optional):
    Create a `.env.local` file:
    ```env
    MONGODB_URI=mongodb://localhost:27017/sarabangla
    JWT_SECRET=your-secret-key
    ```

4.  Run the development server:
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## 👤 User Roles for Demo

-   **Farmer**: List and manage products, join groups.
-   **Buyer**: Browse marketplace and place orders.
-   **Supplier**: List agricultural inputs (B2B).
-   **Admin**: Manage users, products, and call requests.

## 🎨 UI/UX Highlights

-   **Agriculture Theme**: Green/White aesthetic with gradients.
-   **Responsive Design**: Mobile-first approach for accessibility on the field.
-   **Interactive Progress Bars**: Used in the Group Selling system.
-   **Skeleton Loaders**: For smooth data fetching transitions.
"# sarabanglaseedcenter" 
