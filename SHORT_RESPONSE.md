# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim. 

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content). 

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**
Functions like fetch() are asynchronous because they do not block the execution of the rest of the program while waiting for a result. Instead of running line-by-line in strict order, asynchronous code allows long-running operations (like network requests) to run in the background while the JavaScript runtime continues executing other tasks.

This is important because operations such as API requests, database queries, or reading files can take an unpredictable amount of time. If JavaScript executed these tasks synchronously, the entire application would freeze until the task completed. Asynchronous execution (using promises, async/await, or callbacks) allows applications to remain responsive and efficient, especially in web browsers where blocking the main thread would harm user experience. 

## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**
A GET request is used to retrieve data from a server. It does not modify the server’s state and typically sends parameters through the URL query string. For example, when you search for products on Amazon or load a list of blog posts, the application is likely making a GET request under the hood.

A POST request is used to send data to a server to create or modify a resource. The data is usually included in the request body rather than the URL. For example, when you submit a login form, create a new social media post, or sign up for an account, the application sends a POST request to store that new information in a database.

## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**

Vite is a modern frontend build tool and development server designed to improve performance during development. It uses native ES modules in the browser to serve files instantly and only bundles code when building for production.

The main problem Vite solves is slow development startup times and long rebuild times in large JavaScript applications. Traditional bundlers like Webpack process the entire application before starting the development server, which can be slow. Vite avoids this by leveraging the browser’s module system and using fast tooling like ESBuild for transformations.

Alternatives to Vite include Webpack, Parcel, Rollup, and Create React App (which uses Webpack internally). However, Vite is often preferred today because it offers faster startup, faster hot module replacement (HMR), and a simpler configuration experience.
