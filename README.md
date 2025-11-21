# 🗑️ SmartBin Monitor API

## Overview
The SmartBin Monitor is a real-time web application built with Next.js, TypeScript, and Tailwind CSS, designed to display and manage the fill status of a smart waste bin. It features a simple API endpoint to fetch and update the bin's status, providing an interactive and visually engaging user experience.

## Features
*   ✨ **Real-time Status Display**: Dynamically updates the bin's fill status, reflecting whether it's 'Filled' or 'Not Filled'.
*   📊 **Interactive Visualization**: Uses animated indicators and color changes to clearly communicate the bin's current state.
*   🔄 **Status Simulation**: A user interface button allows for manual toggling of the bin's status, ideal for demonstration and testing.
*   🔊 **Audio Alerts**: Plays a distinct sound when the bin status changes to 'Filled', ensuring immediate notification.
*   🚀 **Efficient Data Fetching**: Utilizes `useSWR` for effective data retrieval and caching, ensuring a smooth user experience.
*   🎨 **Modern UI Components**: Leverages Shadcn UI for a professional and accessible component library.
*   ⚙️ **Robust API**: Provides a straightforward REST API for programmatically interacting with the bin's status.

## Getting Started

To get the SmartBin Monitor up and running locally, follow these steps.

### Installation
*   Clone the repository:
    ```bash
    git clone <repository-url>
    cd nextn
    ```
*   Install dependencies using npm:
    ```bash
    npm install
    ```
    or with yarn:
    ```bash
    yarn
    ```

### Environment Variables
No specific environment variables are explicitly required for the core API functionality within the provided code. However, if persistent storage were to be integrated (e.g., a database), relevant connection strings or API keys would be needed in a `.env` file at the project root.

## API Documentation

### Base URL
`/api/bin-status`

### Endpoints

#### GET /api/bin-status
Retrieves the current fill status of the smart bin.

**Request**:
```
No request body required.
```

**Response**:
```json
{
  "status": "Filled"
}
```
or
```json
{
  "status": "Not Filled"
}
```

**Errors**:
- There are no explicit error scenarios defined for this GET endpoint.

#### POST /api/bin-status
Updates the fill status of the smart bin.

**Request**:
```json
{
  "status": "Filled"
}
```
or
```json
{
  "status": "Not Filled"
}
```

**Response**:
```json
{
  "status": "Filled"
}
```
(Returns the newly set status)
or
```json
{
  "status": "Not Filled"
}
```
(Returns the newly set status)

**Errors**:
- `400 Bad Request`: If the request body is not valid JSON or if the `status` field is missing.
- `400 Bad Request`: If the `status` value is neither 'Filled' nor 'Not Filled'.

## Usage

Once the project is installed, you can start the development server:

```bash
npm run dev
# or
yarn dev
```

The application will be accessible at `http://localhost:3000`.

*   **Monitor Status**: The main page will display the current status of the smart bin with a visual indicator.
*   **Simulate Change**: Click the "Simulate Status Change" button to toggle the bin's status between 'Filled' and 'Not Filled'. This action will send a POST request to the API, updating the backend status and reflecting it in the UI.
*   **Audio Notification**: If the bin status changes to 'Filled', an audio alert will play.

## Technologies Used

| Technology         | Description                                                                 | Link                                              |
| :----------------- | :-------------------------------------------------------------------------- | :------------------------------------------------ |
| **Next.js**        | React framework for production-grade applications                           | [Next.js](https://nextjs.org/)                    |
| **TypeScript**     | Strongly typed JavaScript that builds on JavaScript                         | [TypeScript](https://www.typescriptlang.org/)     |
| **React**          | JavaScript library for building user interfaces                             | [React](https://react.dev/)                       |
| **Tailwind CSS**   | Utility-first CSS framework for rapid UI development                        | [Tailwind CSS](https://tailwindcss.com/)          |
| **Shadcn UI**      | Reusable components built with Radix UI and Tailwind CSS                    | [Shadcn UI](https://ui.shadcn.com/)               |
| **SWR**            | React Hooks for Data Fetching                                               | [SWR](https://swr.vercel.app/)                    |
| **Radix UI**       | Low-level UI components for building high-quality, accessible design systems | [Radix UI](https://www.radix-ui.com/)             |
| **Lucide React**   | Beautiful & consistent icon toolkit for React                               | [Lucide React](https://lucide.dev/)               |
| **Genkit AI**      | An open-source framework for building AI-powered applications (in dev deps) | [Genkit AI](https://genkit.dev/)                  |
| **dotenv**         | Loads environment variables from a `.env` file                              | [dotenv](https://www.npmjs.com/package/dotenv)    |

## Contributing

We welcome contributions to the SmartBin Monitor project! If you're interested in improving this application, please follow these guidelines:

*   🐛 **Report Bugs**: If you find a bug, please open an issue describing the problem and steps to reproduce it.
*   💡 **Suggest Enhancements**: Have an idea for a new feature or an improvement? Open an issue to discuss it.
*   🛠️ **Submit Pull Requests**:
    *   Fork the repository.
    *   Create a new branch for your feature or bug fix (`git checkout -b feature/your-feature-name`).
    *   Make your changes and ensure the code adheres to the existing style.
    *   Write clear, concise commit messages.
    *   Push your branch and open a pull request.
    *   Describe your changes thoroughly in the pull request description.

## Author

**[Your Name]**
*   LinkedIn: [Your LinkedIn Profile]
*   Twitter: [Your Twitter Handle]

## Badges

[![Next.js](https://img.shields.io/badge/Next.js-Black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Shadcn UI](https://img.shields.io/badge/Shadcn_UI-Black?style=for-the-badge&logo=shadcnui&logoColor=white)](https://ui.shadcn.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/)

[![Readme was generated by Dokugen](https://img.shields.io/badge/Readme%20was%20generated%20by-Dokugen-brightgreen)](https://www.npmjs.com/package/dokugen)