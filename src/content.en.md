# Turbex Documentation — English Version

## SECTION 1: INTRODUCTION (HOME PAGE)

**Hero Title:** Turbex — Write JavaScript Like HTML

**Hero Subtitle:** A modern, simple, and powerful frontend library that keeps your code clean. No imports, no boilerplate — just write and run.

**Hero Description:**
Turbex is a custom frontend framework that builds reactive UIs like React, but with a much simpler and more readable syntax. You don't need to write `import React from 'react'`. You don't need to import `useState`. You don't need to write `.map()`. Just use Turbex keywords — `va`, `fn`, `useState`, `derived`, `fetch`, `loop`, `cue` — and Turbex handles everything else automatically.

**In simple words:** Think about how in React you have to import everything, write `.map()` in JSX, and remember `useEffect` dependencies. In Turbex, all of that is **built-in**. You just write your UI and logic — the compiler understands the rest.

**Key Features (6 cards on homepage):**

1. **⚡ Zero Boilerplate** — No `import React`, no `export default`. Just write `fn` and your component is ready.
2. **🎯 Custom Keywords** — `va` for variables, `fn` for components, `useState` for state, `derived` for computed values, `fetch` for API data. Everything is built-in.
3. **ðŸ”„ Built-in Routing** — `route`, `jump`, `guard`, `catch` — all built into the library. No need to install a separate router.
4. **ðŸ“¦ Built-in API Fetching** — Write the `fetch` keyword and get loading state, error state, and pagination automatically. No manual `useEffect` + `useState` + `try/catch`.
5. **🎨 Smart Event Binding** — Write `<button cue={handler}>` and the compiler automatically adds `onClick`. Write `<input cue={handler}>` and it automatically adds `onChange`. You don't need to remember event types.
6. **🧠 Reactive State Made Simple** — Create state with `useState`, computed values with `derived`, and global state with `Global`/`Send` — all in one place.

**"Turbex vs React" — Comparison Table:**

| Task | In React | In Turbex |
|------|----------|-----------|
| Create component | `function App() { return (...) }` | `fn App() { return (...) }` |
| Create variable | `let count = 0;` | `va count = 0;` |
| Create state | `const [c, setC] = useState(0)` | `useState(C, setC, 0);` |
| Computed value | `const double = useMemo(() => c * 2, [c])` | `derived Double = C * 2;` |
| API call | `useEffect(() => { fetch... }, [])` + 3 states | `fetch data = { url: "..." }` |
| Loop | `{items.map(item => <li>{item}</li>)}` | `<li loop={items as item}>...</li>` |
| Event listener | `<button onClick={handler}>` | `<button cue={handler}>` |
| Routing | Install React Router | `<route path="/" view={Home} />` |
| Error boundary | Write a class component | `<catch fallback={...}>...</catch>` |

**"How to use this website?" — Short paragraph:**
Select a topic from the left sidebar. Each topic includes: what it is, how it works, 3–4 working examples, and when to use it. Every code block has a copy button — copy with one click. Use the search bar to find any keyword instantly.

---

## SECTION 2: INSTALLATION & SETUP

**Topic Title:** Installation & Setup — Start Turbex in 2 Minutes

**"What is it?"**
To start using Turbex, you only need two things: the VS Code extension (for auto-completion and hover info) and a `.tbx` file. That's it. No npm install, no build setup.

**"How does it make your life easier?"**
In React, you need `npm create vite`, `npm install react react-dom`, `npm run dev` — three commands and 5 minutes of setup. In Turbex: install the VS Code extension, create a `.tbx` file, and start writing. **It takes just 30 seconds.**

**Steps:**

1. **Install VS Code** — If you don't have it, download it from code.visualstudio.com.
2. **Install the Turbex extension** — Open the VS Code Extensions panel (Ctrl+Shift+X), search for "Turbex", and click Install.
3. **Create a new file** — Create a file named `MyComponent.tbx`.
4. **Set the language** — When the file opens, the bottom-right status bar will say "Plain Text". Click it and select "Turbex". Or the `.tbx` extension will set it automatically.
5. **Start writing** — Type `fn` and press Tab — the component template appears.

**What the extension provides:**

- **Auto-completion** — Type `va`, press Tab — `va name = value;` appears. Type `fn`, press Tab — a complete component template appears with the file name automatically used as the component name.
- **Hover Documentation** — Hover your mouse over any keyword (like `useState`), and an info card appears showing: keyword name, category, detail, full explanation, and a clean code example.
- **Smart Snippets** — Every keyword has its own snippet. `u` â†’ `useState(...)`, `d` â†’ `derived`, `f` â†’ `fetch`, `l` â†’ `loop`, `c` â†’ `cue`.
- **File-name based naming** — Using the `fn` snippet inside `UserProfile.tbx` automatically generates `fn UserProfile(props)`. You don't have to type the component name manually.
- **Syntax highlighting** — Turbex keywords (`va`, `fn`, `useState`, `derived`, `fetch`, `loop`, `cue`) appear in distinct colors.

**Example 1: Your First Component (in 30 seconds)**
```turbex
// File: Hello.tbx
fn Hello(props) {
  return (
    <div>
      <h1>Hello, Turbex!</h1>
      <p>This is my first component.</p>
    </div>
  );
}
```
**Explanation:** Create `Hello.tbx`. Type `fn` and press Tab — `fn Hello(props)` is generated automatically. Write your HTML inside. Done — your first component is ready.

**Example 2: Works even without the extension**
```turbex
// You can write Turbex code without the extension too
// You just won't get syntax highlighting or auto-completion
// But the code will still compile — the compiler understands Turbex keywords
va userName = "Ali";
```
**Explanation:** The extension only speeds up coding (snippets, hover info). Turbex code compiles even without it. But development is 10x faster with the extension.

**Example 3: Benefit of file-based naming**
```turbex
// File: ProductCard.tbx
// If you use the 'fn' snippet, it generates:
fn ProductCard(props) {
  return (
    <div class="product-card">
      <h3>{props.name}</h3>
      <p>Rs. {props.price}</p>
    </div>
  );
}
```
**Explanation:** The file is named `ProductCard`, so the `fn` snippet automatically named the component `ProductCard`. You didn't have to type it manually.

**Example 4: Your first complete project**
```turbex
// File: App.tbx
fn App(props) {
  useState(Count, setCount, 0);

  return (
    <div class="app">
      <h1>Turbex Counter App</h1>
      <p>Count: {Count}</p>
      <button cue={() => setCount(Count + 1)}>+1</button>
    </div>
  );
}

// File: index.tbx (entry point)
// <route path="/" view={App} />
```
**Explanation:** `App.tbx` contains a counter component. In `index.tbx`, register the route. Done — your first Turbex app is ready.

**"When to use it?"**
- Whenever starting a new Turbex project
- When adding Turbex components to an existing project
- When you're learning Turbex — installation is step one

---

## SECTION 3: CORE KEYWORDS

### 3.1 `va` — Variable Declaration

**"What is it?"**
`va` is Turbex's custom keyword that compiles down to JavaScript's `let`. So when you write `va count = 0;`, the compiler turns it into `let count = 0;`. Just use `va` instead of `let` — and your code becomes more readable.

**"How does it make your life easier?"**
In JavaScript, `let`, `var`, and `const` can be confusing. `var` is old, `let` is block-scoped, and `const` cannot be reassigned. Turbex uses a single keyword `va` that clearly declares a variable. The reader immediately knows it's a variable. The code stays clean.

**Syntax:**
```turbex
va name = value;
```

**Example 1: Simple variable**
```turbex
va count = 0;
va userName = "Ali";
va isActive = true;
```
**Explanation:** `count` is a number, `userName` is a string, `isActive` is a boolean. All of these compile to JavaScript's `let`.

**Example 2: With an expression**
```turbex
va price = 100;
va qty = 3;
va total = price * qty;
```
**Explanation:** You can use expressions too. The result of `price * qty` is stored in `total`.

**Example 3: Inside a component**
```turbex
fn UserCard(props) {
  va greeting = "Welcome";
  return (
    <div>
      <h2>{greeting}, {props.name}</h2>
    </div>
  );
}
```
**Explanation:** Use `va` for regular variables inside a component. You can render variables in the UI inside `{}`.

**Example 4: Constant value (in place of const)**
```turbex
va PI = 3.14159;
va APP_NAME = "MyApp";
// Note: If you don't want to change a value, still use va
// The compiler turns it into let, but avoid reassigning it
```
**Explanation:** In Turbex, `va` is used for everything. If you don't want to change a value, still use `va` — just don't change it. (A `const` keyword may be added in the future.)

**"When to use it?"**
- Whenever you need a variable that may change
- For temporary values inside a component
- For loop indices or temporary variables
- For storing API responses

---

### 3.2 `fn` — Component Function

**"What is it?"**
`fn` is how you define a component in Turbex. It's like JavaScript's `function` but specifically for building UI components. Inside it, you can write HTML, logic, state — everything. It's similar to a React functional component, but with simpler syntax.

**"How does it make your life easier?"**
In React, you have to write `import React from 'react'`, `export default`, and the `function` keyword. In Turbex, just write `fn` — the compiler handles the rest. And with the extension, typing `fn` automatically uses the file name as the component name.

**Syntax:**
```turbex
fn ComponentName(props) {
  return (
    <div>
      {/* UI here */}
    </div>
  );
}
```

**Example 1: Simple component**
```turbex
fn Welcome(props) {
  return (
    <div>
      <h1>Welcome to Turbex!</h1>
    </div>
  );
}
```
**Explanation:** The simplest component. `props` is optional — if you don't use props, you can write `fn Welcome() { ... }`.

**Example 2: With props**
```turbex
fn UserCard(props) {
  return (
    <div class="card">
      <h2>{props.name}</h2>
      <p>{props.email}</p>
      <p>Age: {props.age}</p>
    </div>
  );
}
```
**Explanation:** `props` contains values passed from the parent component. Writing `{props.name}` renders the name value.

**Example 3: With state and logic**
```turbex
fn Counter(props) {
  useState(Count, setCount, 0);
  derived Double = Count * 2;

  return (
    <div>
      <h2>Count: {Count}</h2>
      <p>Double: {Double}</p>
      <button cue={() => setCount(Count + 1)}>+1</button>
    </div>
  );
}
```
**Explanation:** Inside `fn`, you can declare state and derived values. Everything lives inside `fn` — not outside.

**Example 4: Nested components (component inside component)**
```turbex
fn UserList(props) {
  return (
    <div>
      <h2>All Users</h2>
      <div loop={props.users as user}>
        <UserCard name={user.name} email={user.email} />
      </div>
    </div>
  );
}
```
**Explanation:** You can use one component inside another. `loop` renders `UserCard` for each item in the array. You can pass props from parent to child.

**"When to use it?"**
- For every UI component — pages, cards, buttons, forms, lists
- For reusable UI pieces
- For building the main app layout
- For any component that needs its own logic

---

### 3.3 `useState` (Shortcut: `u`) — Reactive State

**"What is it?"**
`useState` is how you create **reactive state** inside a component. Meaning: you create a value, and whenever it changes, the UI **automatically updates**. No manual DOM updates needed.

**"How does it make your life easier?"**
In plain JavaScript, if you do `let count = 0; count++`, the UI doesn't change. You'd have to write `document.getElementById("count").innerText = count`. In React, you use `useState`, but must import it and use complex syntax: `const [count, setCount] = useState(0)`. In Turbex, just write: `useState(Count, setCount, 0);` — that's it. The compiler automatically creates the state variable and setter function.

**Syntax:**
```turbex
useState(StateName, setStateName, initialValue);
```
- `StateName` — state variable name (start with a Capital letter)
- `setStateName` — setter function name
- `initialValue` — starting value

**Example 1: Counter (most common use case)**
```turbex
fn Counter(props) {
  useState(Count, setCount, 0);

  return (
    <div>
      <h2>Count: {Count}</h2>
      <button cue={() => setCount(Count + 1)}>+1</button>
      <button cue={() => setCount(Count - 1)}>-1</button>
    </div>
  );
}
```
**Explanation:** `Count` starts at 0. `setCount(Count + 1)` increments it. When `Count` changes, the `{Count}` text updates automatically. No manual DOM manipulation.

**Example 2: Text Input (handling user input)**
```turbex
fn SearchBox(props) {
  useState(Query, setQuery, "");

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        cue={(e) => setQuery(e.target.value)}
      />
      <p>You typed: {Query}</p>
    </div>
  );
}
```
**Explanation:** `Query` stores the user's typed text. The `cue` attribute binds the input's change event. On every keystroke, `Query` updates and appears in `<p>`.

**Example 3: Boolean (show/hide toggle)**
```turbex
fn Modal(props) {
  useState(IsOpen, setIsOpen, false);

  return (
    <div>
      <button cue={() => setIsOpen(!IsOpen)}>
        {IsOpen ? "Close" : "Open"} Modal
      </button>
      {IsOpen && (
        <div class="modal">
          <h2>Modal Title</h2>
          <p>The modal is open!</p>
        </div>
      )}
    </div>
  );
}
```
**Explanation:** `IsOpen` is a boolean. Clicking the button toggles it via `setIsOpen(!IsOpen)`. `{IsOpen && ...}` conditionally renders the modal — only visible when true.

**Example 4: Multiple states in one component**
```turbex
fn LoginForm(props) {
  useState(Email, setEmail, "");
  useState(Password, setPassword, "");
  useState(IsLoading, setIsLoading, false);

  return (
    <div>
      <input
        type="email"
        placeholder="Email"
        cue={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        cue={(e) => setPassword(e.target.value)}
      />
      <button cue={() => setIsLoading(true)}>
        {IsLoading ? "Loading..." : "Login"}
      </button>
    </div>
  );
}
```
**Explanation:** Add as many `useState` calls as you need in a component. Each state has its own variable and setter. They are independent — one changing doesn't affect another.

**"When to use it?"**
- When a UI value changes due to user action (counter, input, toggle)
- When handling form inputs
- When tracking loading/error states
- When any value change should immediately update the UI

---

### 3.4 `derived` (Shortcut: `d`) — Computed State

**"What is it?"**
`derived` is a state that is **automatically computed** from other values. You write `derived Total = Price * Qty;` — and whenever `Price` or `Qty` changes, `Total` **recalculates automatically**. You never update it manually.

**"How does it make your life easier?"**
In React, computed values need `useMemo`: `const total = useMemo(() => price * qty, [price, qty])` — you have to remember the dependency array, and forgetting it causes bugs. In Turbex, just write `derived Total = Price * Qty;` — the compiler figures out dependencies and recalculates automatically. Also, you **cannot manually modify** `Total` — it's always accurate.

**Syntax:**
```turbex
derived DerivedName = expression;
```

**Example 1: Total price calculation**
```turbex
fn Cart(props) {
  useState(Price, setPrice, 100);
  useState(Qty, setQty, 2);
  derived Total = Price * Qty;

  return (
    <div>
      <p>Price: Rs. {Price}</p>
      <p>Qty: {Qty}</p>
      <h3>Total: Rs. {Total}</h3>
      <button cue={() => setQty(Qty + 1)}>Add One</button>
    </div>
  );
}
```
**Explanation:** `Total` is always `Price * Qty`. When `Qty` increases, `Total` recalculates automatically. You never updated `Total` — the compiler did.

**Example 2: Conditional derived (discount logic)**
```turbex
fn Checkout(props) {
  useState(Total, setTotal, 800);
  derived Discount = Total > 500 ? Total * 0.1 : 0;
  derived FinalPrice = Total - Discount;

  return (
    <div>
      <p>Total: Rs. {Total}</p>
      <p>Discount (10%): Rs. {Discount}</p>
      <h3>Final: Rs. {FinalPrice}</h3>
    </div>
  );
}
```
**Explanation:** If `Total` > 500, apply 10% discount; otherwise 0. `FinalPrice` = `Total - Discount`. When `Total` changes, both `Discount` and `FinalPrice` update automatically.

**Example 3: Derived from multiple sources**
```turbex
fn UserProfile(props) {
  useState(FirstName, setFirstName, "Ali");
  useState(LastName, setLastName, "Khan");
  derived FullName = FirstName + " " + LastName;
  derived Initials = FirstName[0] + LastName[0];

  return (
    <div>
      <h2>{FullName}</h2>
      <p>Initials: {Initials}</p>
    </div>
  );
}
```
**Explanation:** `FullName` derives from two states. `Initials` also derives from both. When either `FirstName` or `LastName` changes, both derived values update.

**Example 4: Derived list filtering**
```turbex
fn ProductList(props) {
  useState(SearchTerm, setSearchTerm, "");
  va AllProducts = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Tablet", price: 30000 }
  ];
  derived FilteredProducts = AllProducts.filter(p =>
    p.name.toLowerCase().includes(SearchTerm.toLowerCase())
  );

  return (
    <div>
      <input
        placeholder="Search products..."
        cue={(e) => setSearchTerm(e.target.value)}
      />
      <div loop={FilteredProducts as product}>
        <p>{product.name} — Rs. {product.price}</p>
      </div>
    </div>
  );
}
```
**Explanation:** `FilteredProducts` filters products based on `SearchTerm`. As the user types, the filter applies automatically. You never call the filter function manually.

**"When to use it?"**
- When a value is calculated from other values (total, average, count)
- When filtering or sorting (search results, sorted list)
- When handling conditional logic (discounts, validation, permissions)
- When a value must always remain consistent (cannot be manually changed)

---

### 3.5 `fetch` (Shortcut: `f`) — Async Data Fetching

**"What is it?"**
`fetch` is Turbex's built-in API data fetching system. You write one `fetch` declaration and Turbex **automatically handles 5 things**: (1) making the API call, (2) loading state, (3) error state, (4) storing data, (5) pagination. You don't have to write manual `useEffect`, `useState` (for loading), `useState` (for error), `useState` (for data), `try/catch`, or `.then()`.

**"How does it make your life easier?"**
In React, fetching API data is a 15-line job: write `useEffect`, create 3 `useState`s, call `fetch()`, set data in `.then()`, set error in `.catch()`, set loading false in `.finally()`. Then conditionally render in JSX: `loading ? <Spinner /> : error ? <Error /> : <Data />`. In Turbex, just write:
```turbex
fetch users = { url: "https://api.example.com/users", paginate: { page: 1, limit: 6 } }
```
Then use `<Loading check={users}>`, `<Error check={users}>`, `<RFV check={users}>` — a complete API system in 4 lines. **15 lines â†’ 4 lines.** And pagination is handled automatically.

**Syntax:**
```turbex
fetch dataName = {
  url: "https://api.example.com/data",
  paginate: { page: 1, limit: 6 }  // optional
}
```

**Example 1: Simple API call**
```turbex
fn UserList(props) {
  fetch users = {
    url: "https://jsonplaceholder.typicode.com/users"
  }

  return (
    <div>
      <Loading check={users}>
        <p>Loading users...</p>
      </Loading>
      <Error check={users}>
        <p>An error occurred!</p>
      </Error>
      <RFV check={users}>
        <div loop={users.data as user}>
          <p>{user.name}</p>
        </div>
      </RFV>
    </div>
  );
}
```
**Explanation:** The `users` object automatically gets these properties: `users.data` (API response), `users.loading` (true/false), `users.error` (error object). `<Loading>`, `<Error>`, and `<RFV>` use these properties to conditionally render.

**Example 2: Paginated API call**
```turbex
fn PostList(props) {
  fetch posts = {
    url: "https://jsonplaceholder.typicode.com/posts",
    paginate: { page: 1, limit: 6 }
  }

  return (
    <div>
      <Loading check={posts}>
        <p>Loading posts...</p>
      </Loading>
      <Error check={posts}>
        <p>Failed to load posts.</p>
      </Error>
      <RFV check={posts}>
        <div loop={posts.data as post}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
        <Pager check={posts} />
      </RFV>
    </div>
  );
}
```
**Explanation:** With the `paginate` config, Turbex automatically fetches page 1 with limit 6. `<Pager>` automatically renders Prev/Next buttons and page numbers. When the user clicks, the next page is fetched — you do nothing.

**Example 3: Single item fetch (e.g., user detail)**
```turbex
fn UserDetail(props) {
  fetch user = {
    url: `https://jsonplaceholder.typicode.com/users/${props.id}`
  }

  return (
    <div>
      <Loading check={user}><p>Loading...</p></Loading>
      <Error check={user}><p>User not found!</p></Error>
      <RFV check={user}>
        <h1>{user.data.name}</h1>
        <p>Email: {user.data.email}</p>
        <p>Phone: {user.data.phone}</p>
      </RFV>
    </div>
  );
}
```
**Explanation:** Single item fetch uses the same pattern. `user.data` contains a single object (not an array). The URL is dynamic using `props.id`.

**Example 4: Multiple API calls in one component**
```turbex
fn Dashboard(props) {
  fetch users = {
    url: "https://api.example.com/users",
    paginate: { page: 1, limit: 5 }
  }
  fetch orders = {
    url: "https://api.example.com/orders",
    paginate: { page: 1, limit: 5 }
  }

  return (
    <div>
      <h2>Users</h2>
      <Loading check={users}><p>Loading users...</p></Loading>
      <RFV check={users}>
        <div loop={users.data as user}>
          <p>{user.name}</p>
        </div>
        <Pager check={users} />
      </RFV>

      <h2>Orders</h2>
      <Loading check={orders}><p>Loading orders...</p></Loading>
      <RFV check={orders}>
        <div loop={orders.data as order}>
          <p>Order #{order.id}</p>
        </div>
        <Pager check={orders} />
      </RFV>
    </div>
  );
}
```
**Explanation:** Add as many `fetch` calls as needed in one component. Each call has its own independent `data`, `loading`, `error`, and `page`. Everything is managed separately.

**"When to use it?"**
- Whenever fetching data from an API (GET request)
- When pagination is needed (lists, posts, products)
- When handling loading and error states
- When making multiple API calls in one component

---

## SECTION 4: UI PRIMITIVES (Turbex Tags)

### 4.1 `<Loading check={data}>`

**"What is it?"**
`<Loading>` is a Turbex tag that **only renders when data is loading**. Inside it, you can write a spinner, "Loading..." text, or skeleton UI. Pass the `fetch` object to the `check` attribute to watch its loading state.

**"How does it make your life easier?"**
In React, you must manually write `{loading && <Spinner />}` and manage the `loading` state with `useState`. In Turbex, the `loading` property from `fetch` automatically works with `<Loading>`. You don't need to create a separate loading state.

**Syntax:**
```turbex
<Loading check={fetchDataObject}>
  {/* Loading UI here */}
</Loading>
```

**Example 1: Simple loading text**
```turbex
fetch users = { url: "https://api.example.com/users" }

<Loading check={users}>
  <p>Loading users...</p>
</Loading>
```
**Explanation:** When `users.loading` is true, this `<p>` is shown. Once data arrives, the block disappears.

**Example 2: With a spinner**
```turbex
fetch products = { url: "https://api.example.com/products" }

<Loading check={products}>
  <div class="spinner">â³ Loading products...</div>
</Loading>
```
**Explanation:** You can put any UI inside — spinner, skeleton, progress bar, anything.

**Example 3: Skeleton UI**
```turbex
fetch posts = { url: "https://api.example.com/posts" }

<Loading check={posts}>
  <div class="skeleton">
    <div class="skeleton-line"></div>
    <div class="skeleton-line"></div>
    <div class="skeleton-line"></div>
  </div>
</Loading>
```
**Explanation:** Skeleton UI — grey boxes shown while content loads. Common in professional apps. Easy to build inside `<Loading>`.

**Example 4: Multiple loading blocks**
```turbex
fetch users = { url: "https://api.example.com/users" }
fetch orders = { url: "https://api.example.com/orders" }

<Loading check={users}><p>Users loading...</p></Loading>
<Loading check={orders}><p>Orders loading...</p></Loading>
```
**Explanation:** Each `fetch` has its own `<Loading>` block. When one finishes loading, its loading disappears while the other may still be loading.

**"When to use it?"**
- When API data is loading
- When giving user feedback that something is happening
- When showing skeleton UI
- When blocking UI until data is ready

---

### 4.2 `<Error check={data}>`

**"What is it?"**
`<Error>` **only renders when the API call fails** — network error, 404, 500, timeout, anything. Inside it, you can write an error message, retry button, or any UI.

**"How does it make your life easier?"**
In React, you must create an `error` state, write `try/catch`, and then `{error && <ErrorUI />}`. In Turbex, `fetch` automatically maintains the error state and `<Error>` renders it. No manual error handling needed.

**Syntax:**
```turbex
<Error check={fetchDataObject}>
  {/* Error UI here */}
</Error>
```

**Example 1: Simple error message**
```turbex
fetch users = { url: "https://api.example.com/users" }

<Error check={users}>
  <p>Failed to load users. Check your internet.</p>
</Error>
```
**Explanation:** If the API call fails, this message appears. Otherwise, the block is skipped.

**Example 2: With a retry button**
```turbex
fetch users = { url: "https://api.example.com/users" }

<Error check={users}>
  <div class="error-box">
    <p>Something went wrong!</p>
    <button cue={() => /* retry logic */}>
      Try Again
    </button>
  </div>
</Error>
```
**Explanation:** You can offer the user a retry option on error. Bind the button with `cue`.

**Example 3: Different error messages**
```turbex
fetch data = { url: "https://api.example.com/data" }

<Error check={data}>
  <div>
    <h3>Error!</h3>
    <p>Your data could not be loaded.</p>
    <p>Error details: {data.error?.message}</p>
  </div>
</Error>
```
**Explanation:** `data.error` contains the error object. Use `data.error.message` to display the actual error message (if available).

**Example 4: Error + Loading together**
```turbex
fetch users = { url: "https://api.example.com/users" }

<Loading check={users}><p>Loading...</p></Loading>
<Error check={users}><p>An error occurred!</p></Error>
<RFV check={users}>
  <p>Data loaded: {users.data.length} users</p>
</RFV>
```
**Explanation:** Use all three tags together — this is the recommended pattern. Only one renders at a time: either Loading, Error, or RFV.

**"When to use it?"**
- When an API call might fail
- When informing the user about an error
- When offering a retry option
- When implementing graceful error handling

---

### 4.3 `<RFV check={data}>` — Render Final View

**"What is it?"**
`<RFV>` stands for **Render Final View**. This tag **only renders when data has loaded successfully and there is no error**. This is your **main UI** — what the user sees with the data.

**"How does it make your life easier?"**
In React, you must manually check: `{!loading && !error && <MainUI />}`. This condition gets complex with multiple states. In Turbex, `<RFV>` automatically checks if data is ready. No condition needed.

**Syntax:**
```turbex
<RFV check={fetchDataObject}>
  {/* Main UI here */}
</RFV>
```

**Example 1: Simple data display**
```turbex
fetch users = { url: "https://api.example.com/users" }

<RFV check={users}>
  <h1>Total Users: {users.data.length}</h1>
  <div loop={users.data as user}>
    <p>{user.name}</p>
  </div>
</RFV>
```
**Explanation:** Once data arrives, this UI appears. Until then, the block stays hidden.

**Example 2: With loop**
```turbex
fetch products = { url: "https://api.example.com/products" }

<RFV check={products}>
  <div class="product-grid" loop={products.data as product}>
    <div class="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>Rs. {product.price}</p>
    </div>
  </div>
</RFV>
```
**Explanation:** With the `loop` attribute, a card renders for each product. All of this only shows when data is ready.

**Example 3: With pagination**
```turbex
fetch posts = {
  url: "https://api.example.com/posts",
  paginate: { page: 1, limit: 6 }
}

<RFV check={posts}>
  <div loop={posts.data as post}>
    <h3>{post.title}</h3>
  </div>
  <Pager check={posts} />
</RFV>
```
**Explanation:** Place `<Pager>` inside `<RFV>` — pagination buttons appear only when data is ready. Otherwise, you'd see empty pagination.

**Example 4: Complete pattern (all three tags)**
```turbex
fetch users = {
  url: "https://api.example.com/users",
  paginate: { page: 1, limit: 5 }
}

<Loading check={users}>
  <p>Loading users...</p>
</Loading>

<Error check={users}>
  <p>Failed to load users!</p>
</Error>

<RFV check={users}>
  <div loop={users.data as user}>
    <p>{user.name} — {user.email}</p>
  </div>
  <Pager check={users} />
</RFV>
```
**Explanation:** This is the **recommended pattern**. Use these three tags with every API call. Loading â†’ Error â†’ RFV — the user always sees the right state.

**"When to use it?"**
- When showing UI after API data has successfully loaded
- When you want no UI shown until data is ready
- When showing a list with pagination
- With every `fetch` — this is the standard pattern

---

### 4.4 `<Pager check={data} />`

**"What is it?"**
`<Pager>` is a Turbex tag that **automatically builds pagination controls** (Prev, Next, page numbers). You don't have to manually create buttons, manage page state, or trigger API calls.

**"How does it make your life easier?"**
In React, pagination is complex: current page state, calculating total pages, Prev/Next buttons, page number buttons, triggering API calls on click, handling edge cases (first page, last page). In Turbex, just write `<Pager check={data} />` — **everything is automatic**. It derives total pages from the `fetch` `paginate` config and renders buttons.

**Syntax:**
```turbex
<Pager check={fetchDataObject} />
```

**Example 1: Simple pagination**
```turbex
fetch posts = {
  url: "https://api.example.com/posts",
  paginate: { page: 1, limit: 6 }
}

<RFV check={posts}>
  <div loop={posts.data as post}>
    <h3>{post.title}</h3>
  </div>
  <Pager check={posts} />
</RFV>
```
**Explanation:** The `paginate` config tells Turbex to show 6 items per page. `<Pager>` automatically renders Prev/Next and page numbers.

**Example 2: Pagination with data count**
```turbex
fetch users = {
  url: "https://api.example.com/users",
  paginate: { page: 1, limit: 10 }
}

<RFV check={users}>
  <h2>Total: {users.data.length} users this page</h2>
  <div loop={users.data as user}>
    <p>{user.name}</p>
  </div>
  <Pager check={users} />
</RFV>
```
**Explanation:** `users.data.length` shows how many users are on the current page. You can display this alongside `<Pager>`.

**Example 3: Pagination with loading**
```turbex
fetch products = {
  url: "https://api.example.com/products",
  paginate: { page: 1, limit: 5 }
}

<Loading check={products}><p>Loading...</p></Loading>
<Error check={products}><p>Error!</p></Error>
<RFV check={products}>
  <div loop={products.data as product}>
    <p>{product.name}</p>
  </div>
  <Pager check={products} />
</RFV>
```
**Explanation:** When the user clicks `<Pager>`, `products.loading` becomes true — `<Loading>` appears. Once data arrives, `<RFV>` updates. All automatic.

**Example 4: Multiple pagers in one component**
```turbex
fetch users = { url: "https://api.example.com/users", paginate: { page: 1, limit: 5 } }
fetch orders = { url: "https://api.example.com/orders", paginate: { page: 1, limit: 5 } }

<RFV check={users}>
  <div loop={users.data as user}><p>{user.name}</p></div>
  <Pager check={users} />
</RFV>

<RFV check={orders}>
  <div loop={orders.data as order}><p>Order #{order.id}</p></div>
  <Pager check={orders} />
</RFV>
```
**Explanation:** Each `fetch` has its own `<Pager>`. They are independent — changing one page doesn't affect the other.

**"When to use it?"**
- When displaying a paginated list (posts, products, users)
- When allowing the user to navigate between pages
- When the API call uses `paginate` config
- Inside `<RFV>` — so buttons only show with data

---

### 4.5 `loop` (Shortcut: `l`) — Loop over Array

**"What is it?"**
`loop` is a Turbex attribute that **renders HTML for each item in an array**. Like React's `.map()`, but as an HTML attribute. Write `<div loop={items as item}>` and that div renders for each item.

**"How does it make your life easier?"**
In React, you write `.map()`: `{items.map(item => <div key={item.id}>{item.name}</div>)}` — parentheses, arrow functions, `key` props — all to remember. In Turbex, just: `<div loop={items as item}>{item.name}</div>`. **And no `key` needed** — the compiler handles it. The HTML stays readable.

**Syntax:**
```turbex
<tagName loop={arrayName as itemName}>
  {/* UI for each itemName */}
</tagName>
```

**Example 1: Simple list**
```turbex
va fruits = ["Apple", "Banana", "Mango"];

<ul loop={fruits as fruit}>
  <li>{fruit}</li>
</ul>
```
**Explanation:** An `<li>` renders for each item in `fruits`. `{fruit}` displays the current item's value.

**Example 2: Objects array**
```turbex
va users = [
  { name: "Ali", age: 25 },
  { name: "Sara", age: 30 },
  { name: "John", age: 28 }
];

<div loop={users as user}>
  <h3>{user.name}</h3>
  <p>Age: {user.age}</p>
</div>
```
**Explanation:** A div renders for each user object. Access properties with `{user.name}` and `{user.age}`.

**Example 3: With API data**
```turbex
fetch products = { url: "https://api.example.com/products" }

<RFV check={products}>
  <div class="grid" loop={products.data as product}>
    <div class="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>Rs. {product.price}</p>
    </div>
  </div>
</RFV>
```
**Explanation:** Looping over an API-returned array. A card renders for each product.

**Example 4: Nested loops**
```turbex
va categories = [
  { name: "Electronics", items: ["TV", "Mobile", "Laptop"] },
  { name: "Clothing", items: ["Shirt", "Pants", "Shoes"] }
];

<div loop={categories as category}>
  <h2>{category.name}</h2>
  <ul loop={category.items as item}>
    <li>{item}</li>
  </ul>
</div>
```
**Explanation:** Nested loops — a loop inside a loop. Each category renders its items inside. Very easy.

**"When to use it?"**
- When rendering HTML for each array item
- When displaying a list from an API
- When building table rows, list items, cards
- When working with nested data structures (categories â†’ items)

---

### 4.6 `cue` (Shortcut: `c`) — Event Listener

**"What is it?"**
`cue` is Turbex's **smart event binding** system. Write `<button cue={handler}>` — and the compiler **automatically knows** to attach `onClick`. Write `<input cue={handler}>` — it attaches `onChange`. No need to remember event types.

**"How does it make your life easier?"**
In React, you must remember the correct event type for each element: `onClick` for buttons, `onChange` for inputs, `onSubmit` for forms, `onChange` for selects. Forget it and the event doesn't work. In Turbex, just write `cue` — the compiler sees the element and attaches the right event. **And the code stays readable** — `cue` immediately tells you an event handler is there.

**Syntax:**
```turbex
<tagName cue={handlerFunction}>...</tagName>
```

**Event mapping (the compiler does this automatically):**

| Element | Auto Event |
|---------|-----------|
| `<button>` | `onClick` |
| `<input>` | `onChange` |
| `<form>` | `onSubmit` |
| `<select>` | `onChange` |
| `<textarea>` | `onChange` |

**Example 1: Button click**
```turbex
fn Counter(props) {
  useState(Count, setCount, 0);

  return (
    <div>
      <p>Count: {Count}</p>
      <button cue={() => setCount(Count + 1)}>+1</button>
    </div>
  );
}
```
**Explanation:** `<button cue={...}>` — the compiler knows this is a click event. No need to write `onClick`.

**Example 2: Input change**
```turbex
fn SearchBox(props) {
  useState(Query, setQuery, "");

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        cue={(e) => setQuery(e.target.value)}
      />
      <p>You typed: {Query}</p>
    </div>
  );
}
```
**Explanation:** `<input cue={...}>` — the compiler attaches `onChange`. `e.target.value` gives the current input value.

**Example 3: Form submit**
```turbex
fn LoginForm(props) {
  useState(Email, setEmail, "");
  useState(Password, setPassword, "");

  fn handleSubmit() {
    console.log("Login with:", Email, Password);
    // Make API call
  }

  return (
    <form cue={handleSubmit}>
      <input
        type="email"
        placeholder="Email"
        cue={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        cue={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
    </form>
  );
}
```
**Explanation:** `<form cue={handleSubmit}>` — the compiler attaches `onSubmit`. When the form submits, `handleSubmit` is called. The `button type="submit"` triggers submission.

**Example 4: Multiple events in one component**
```turbex
fn TodoApp(props) {
  useState(Todos, setTodos, []);
  useState(NewTodo, setNewTodo, "");

  fn addTodo() {
    setTodos([...Todos, NewTodo]);
    setNewTodo("");
  }

  fn deleteTodo(index) {
    setTodos(Todos.filter((_, i) => i !== index));
  }

  return (
    <div>
      <input
        placeholder="New todo..."
        cue={(e) => setNewTodo(e.target.value)}
      />
      <button cue={addTodo}>Add</button>
      <div loop={Todos as todo}>
        <p>{todo}</p>
        <button cue={() => deleteTodo(index)}>Delete</button>
      </div>
    </div>
  );
}
```
**Explanation:** Each element has its own `cue` handler. Input change, button click — all automatically bound. No need to remember event types.

**"When to use it?"**
- Whenever handling any event (click, change, submit)
- When binding events to buttons, inputs, forms, selects
- When you don't want to memorize event types
- For every interactive element — this is the standard way

---

## SECTION 5: ROUTING & GUARDS

### 5.1 `route` (Shortcut: `r`) — Route Registration

**"What is it?"**
`<route>` maps a URL path to a Turbex component. Meaning: when the user goes to `/about`, render `AboutPage`. When they go to `/contact`, render `ContactPage`. It's an alternative to React Router — but much simpler.

**"How does it make your life easier?"**
In React, routing requires installing React Router, importing `BrowserRouter`, `Routes`, `Route`, and remembering `path` and `element` props. In Turbex, just write `<route path="/about" view={AboutPage} />` — **that's it**. No extra library, no imports.

**Syntax:**
```turbex
<route path="/url-path" view={ComponentName} />
```

**Example 1: Simple routes**
```turbex
fn App(props) {
  return (
    <div>
      <nav>
        <jump to="/">Home</jump>
        <jump to="/about">About</jump>
        <jump to="/contact">Contact</jump>
      </nav>
      <main>
        <route path="/" view={HomePage} />
        <route path="/about" view={AboutPage} />
        <route path="/contact" view={ContactPage} />
      </main>
    </div>
  );
}
```
**Explanation:** Three routes are registered. `<jump>` handles navigation. When the user goes to `/about`, `AboutPage` renders.

**Example 2: Dynamic route (with parameter)**
```turbex
fn App(props) {
  return (
    <div>
      <route path="/" view={HomePage} />
      <route path="/users/:id" view={UserDetail} />
      <route path="/products/:category" view={ProductList} />
    </div>
  );
}
```
**Explanation:** `:id` and `:category` are dynamic parameters. At `/users/5`, `UserDetail` renders with `props.id` = `5`. At `/products/electronics`, `ProductList` renders with `props.category` = `electronics`.

**Example 3: Nested routes (with layout)**
```turbex
fn App(props) {
  return (
    <div class="app-layout">
      <header>
        <h1>My App</h1>
        <nav>
          <jump to="/">Home</jump>
          <jump to="/dashboard">Dashboard</jump>
          <jump to="/settings">Settings</jump>
        </nav>
      </header>
      <main>
        <route path="/" view={HomePage} />
        <route path="/dashboard" view={DashboardPage} />
        <route path="/settings" view={SettingsPage} />
      </main>
      <footer>
        <p>Â© 2024 My App</p>
      </footer>
    </div>
  );
}
```
**Explanation:** Header and footer are common across all pages. Inside `<main>`, content changes based on the route. This is the standard layout pattern.

**Example 4: With protected routes**
```turbex
fn App(props) {
  va isLoggedIn = Global("isLoggedIn");

  return (
    <div>
      <route path="/" view={HomePage} />
      <route path="/login" view={LoginPage} />
      <guard if={isLoggedIn} protected={to="/login"}>
        <route path="/dashboard" view={DashboardPage} />
        <route path="/profile" view={ProfilePage} />
      </guard>
    </div>
  );
}
```
**Explanation:** Routes inside `<guard>` are only for logged-in users. If `isLoggedIn` is false, navigating to `/dashboard` or `/profile` redirects to `/login`.

**"When to use it?"**
- When building a multi-page app
- When different components should render for different URLs
- When you need dynamic URLs (user detail, product detail)
- When switching pages inside a layout

---

### 5.2 `<jump to="/path">` — Navigation Link

**"What is it?"**
`<jump>` is Turbex's **internal navigation** tag. It's like `<a>` but **does not reload the page** — it only changes the route. When a user clicks `<jump to="/about">`, the URL becomes `/about` and `AboutPage` renders — without a page refresh.

**"How does it make your life easier?"**
In React Router, you use `<Link to="/about">` and must import it. Normal `<a href="/about">` causes a full page reload (killing the SPA benefit). In Turbex, `<jump>` is built-in — no imports, and it does SPA navigation. **And the difference from `<a>` is clear** — `<a>` for external links, `<jump>` for internal routes.

**Syntax:**
```turbex
<jump to="/url-path">Link Text</jump>
```

**Example 1: Simple navigation**
```turbex
<nav>
  <jump to="/">Home</jump>
  <jump to="/about">About Us</jump>
  <jump to="/contact">Contact</jump>
</nav>
```
**Explanation:** Three navigation links. Clicking changes the route without reloading the page.

**Example 2: Dynamic navigation (with parameter)**
```turbex
<RFV check={users}>
  <div loop={users.data as user}>
    <h3>{user.name}</h3>
    <jump to={`/users/${user.id}`}>View Profile</jump>
  </div>
</RFV>
```
**Explanation:** Template literals create dynamic URLs. Each user gets a unique link. Clicking opens that user's detail page.

**Example 3: Styled navigation (with class)**
```turbex
<nav class="main-nav">
  <jump to="/" class="nav-link">Home</jump>
  <jump to="/products" class="nav-link">Products</jump>
  <jump to="/cart" class="nav-link">
    Cart ({CartCount})
  </jump>
</nav>
```
**Explanation:** You can attach classes and attributes to `<jump>` — just like `<a>`. Use CSS classes for styling.

**Example 4: External vs internal links**
```turbex
<div>
  {/* Internal navigation — Turbex route */}
  <jump to="/about">About Page</jump>

  {/* External link — use normal <a> */}
  <a href="https://google.com" target="_blank">
    Google
  </a>

  {/* Back button */}
  <jump to="/">â† Back to Home</jump>
</div>
```
**Explanation:** Use `<jump>` for internal navigation and `<a>` for external links. A back button can also be made with `<jump to="/">`.

**"When to use it?"**
- When navigating between internal pages
- When building navigation menus
- When you need dynamic links (user profiles, product pages)
- When you want SPA behavior (no page reload)

---

### 5.3 `<guard>` — Protected Route

**"What is it?"**
`<guard>` is a Turbex tag that **protects content**. If the condition (`if`) is true, the content inside renders. If false, the user is **redirected** to the path given in `protected`. This is for auth-protected pages — like a dashboard only for logged-in users.

**"How does it make your life easier?"**
In React, protected routes require manual checks: `if (!isLoggedIn) return <Navigate to="/login" />;` — repeated in every protected component. Or you must build a separate `PrivateRoute` component. In Turbex, just write `<guard if={isLoggedIn} protected={to="/login"}>` — **that's it**. One place to protect, all routes covered.

**Syntax:**
```turbex
<guard if={condition} protected={to="/redirect-path"}>
  {/* Protected content */}
</guard>
```

**Example 1: Simple auth guard**
```turbex
fn Dashboard(props) {
  va isLoggedIn = Global("isLoggedIn");

  return (
    <guard if={isLoggedIn} protected={to="/login"}>
      <h1>Dashboard</h1>
      <p>Welcome to your dashboard!</p>
    </guard>
  );
}
```
**Explanation:** If `isLoggedIn` is true, the dashboard shows. If false, the user is redirected to `/login`.

**Example 2: Multiple routes inside a guard**
```turbex
fn App(props) {
  va isLoggedIn = Global("isLoggedIn");

  return (
    <div>
      <route path="/" view={HomePage} />
      <route path="/login" view={LoginPage} />

      <guard if={isLoggedIn} protected={to="/login"}>
        <route path="/dashboard" view={DashboardPage} />
        <route path="/profile" view={ProfilePage} />
        <route path="/settings" view={SettingsPage} />
      </guard>
    </div>
  );
}
```
**Explanation:** Three routes inside one guard. If the user isn't logged in, all three redirect to `/login`. One guard, three routes protected.

**Example 3: Role-based guard (admin only)**
```turbex
fn AdminPanel(props) {
  va currentUser = Global("currentUser");
  derived IsAdmin = currentUser?.role === "admin";

  return (
    <guard if={IsAdmin} protected={to="/"}>
      <h1>Admin Panel</h1>
      <p>For admins only.</p>
    </guard>
  );
}
```
**Explanation:** `IsAdmin` is computed via `derived`. If the user isn't an admin, they're redirected to the home page.

**Example 4: Condition-based guard (e.g., subscription)**
```turbex
fn PremiumContent(props) {
  va subscription = Global("subscription");
  derived HasAccess = subscription?.status === "active";

  return (
    <guard if={HasAccess} protected={to="/pricing"}>
      <h1>Premium Content</h1>
      <p>This is for premium users only.</p>
    </guard>
  );
}
```
**Explanation:** Subscription status is checked. If not active, the user is redirected to the pricing page.

**"When to use it?"**
- When building auth-protected pages (dashboard, profile)
- When you need role-based access control (admin panel)
- When protecting subscription-based content
- When redirecting based on any condition

---

### 5.4 `<catch>` — Error Boundary

**"What is it?"**
`<catch>` is a Turbex **error boundary**. It **catches UI rendering errors** and shows a **fallback UI** — the whole app doesn't crash. In React, error boundaries require a class component (`componentDidCatch`), but in Turbex, just use the `<catch>` tag.

**"How does it make your life easier?"**
In React, an error boundary requires a whole class component:
```javascript
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  componentDidCatch(error) { this.setState({ hasError: true }); }
  render() { return this.state.hasError ? <Fallback /> : this.props.children; }
}
```
In Turbex, just:
```turbex
<catch fallback={<p>Something went wrong</p>}>
  <RiskyComponent />
</catch>
```
**10+ lines â†’ 3 lines.** And no class component.

**Syntax:**
```turbex
<catch fallback={fallbackUI}>
  {/* Risky UI */}
</catch>
```

**Example 1: Simple error boundary**
```turbex
<catch fallback={<p>Something went wrong!</p>}>
  <UserProfile userId={UserId} />
</catch>
```
**Explanation:** If an error occurs while rendering `UserProfile`, the fallback message appears. The rest of the app keeps running.

**Example 2: Detailed fallback UI**
```turbex
<catch fallback={
  <div class="error-box">
    <h2>Oops!</h2>
    <p>This section failed to load.</p>
    <button cue={() => location.reload()}>
      Reload Page
    </button>
  </div>
}>
  <ComplexDashboard />
</catch>
```
**Explanation:** The fallback can be any UI — message, retry button, reload button, anything.

**Example 3: Multiple error boundaries**
```turbex
<div>
  <catch fallback={<p>Header failed</p>}>
    <Header />
  </catch>

  <catch fallback={<p>Content failed</p>}>
    <MainContent />
  </catch>

  <catch fallback={<p>Footer failed</p>}>
    <Footer />
  </catch>
</div>
```
**Explanation:** Each section has its own error boundary. If `MainContent` fails, only its fallback shows — header and footer stay normal. Better isolation.

**Example 4: Difference between error boundary and API error**
```turbex
<catch fallback={<p>Component crashed!</p>}>
  <UserList />
</catch>

// And inside UserList:
fn UserList(props) {
  fetch users = { url: "https://api.example.com/users" }

  return (
    <div>
      <Error check={users}>
        <p>API error — data not found</p>
      </Error>
      <RFV check={users}>
        <div loop={users.data as user}>
          <p>{user.name}</p>
        </div>
      </RFV>
    </div>
  );
}
```
**Explanation:** `<Error>` is for API errors (network failure, 404). `<catch>` is for rendering errors (component crash, null access). They are different — use both.

**"When to use it?"**
- When you want a component error not to crash the whole app
- When you need a safety net around complex components
- When showing a graceful fallback to the user
- When multiple sections exist and one failing shouldn't stop others

---

## SECTION 6: LIFECYCLE & STATE PRIMITIVES

### 6.1 `mount()` — Mount Hook

**"What is it?"**
`mount()` is a lifecycle hook that runs **as soon as the component loads into the DOM**. Similar to React's `useEffect(() => {}, [])` — but much simpler. Inside it, you can write initialization logic: fetching data, setting global state, attaching event listeners, etc.

**"How does it make your life easier?"**
In React, you must remember the `useEffect` dependency array — an empty array `[]` means "run once". Forgetting causes infinite loops. In Turbex, `mount()` is clear — **it runs only once** when the component loads. No dependencies, no confusion.

**Syntax:**
```turbex
mount() {
  // Initialization logic
}
```

**Example 1: Simple initialization**
```turbex
fn App(props) {
  mount() {
    console.log("App component loaded!");
  }

  return (
    <div>
      <h1>My App</h1>
    </div>
  );
}
```
**Explanation:** `console.log` runs as soon as the component loads. Only once — not on re-renders.

**Example 2: Setting global state**
```turbex
fn App(props) {
  mount() {
    Send:Global("theme", "light");
    Send:Global("currentUser", null);
    Send:Global("isLoggedIn", false);
  }

  return (
    <div>
      <route path="/" view={HomePage} />
    </div>
  );
}
```
**Explanation:** Initial global state values are set as soon as the app loads. A common `mount()` use case.

**Example 3: Attaching an event listener**
```turbex
fn WindowTracker(props) {
  mount() {
    window.addEventListener("resize", handleResize);
  }

  cleanup() {
    window.removeEventListener("resize", handleResize);
  }

  fn handleResize() {
    console.log("Window resized!");
  }

  return (
    <div>
      <p>Window size tracker</p>
    </div>
  );
}
```
**Explanation:** The event listener is attached in `mount()` and removed in `cleanup()`. Best practice to prevent memory leaks.

**Example 4: Starting a timer**
```turbex
fn Clock(props) {
  useState(Time, setTime, new Date().toLocaleTimeString());

  mount() {
    va timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
  }

  cleanup() {
    clearInterval(timer);
  }

  return (
    <div>
      <h2>Current Time: {Time}</h2>
    </div>
  );
}
```
**Explanation:** The timer starts in `mount()` and is cleared in `cleanup()`. `Time` updates every second. The timer stops when the component unmounts.

**"When to use it?"**
- When doing something as soon as the component loads
- When initializing global state
- When attaching event listeners
- When starting timers or intervals

---

### 6.2 `cleanup()` — Cleanup Hook

**"What is it?"**
`cleanup()` is a lifecycle hook that runs **when the component unmounts** (or on route change). Similar to the return function of React's `useEffect`. Inside it, you write teardown logic: clearing timers, removing event listeners, closing connections, canceling subscriptions.

**"How does it make your life easier?"**
In React, cleanup logic must be returned inside `useEffect` — which can be confusing (a return function? dependencies?). In Turbex, `cleanup()` is a separate hook — completely clear. `mount()` for setup, `cleanup()` for teardown — both separate and readable.

**Syntax:**
```turbex
cleanup() {
  // Teardown logic
}
```

**Example 1: Clearing a timer**
```turbex
fn Clock(props) {
  mount() {
    va timer = setInterval(() => {
      console.log("Tick");
    }, 1000);
  }

  cleanup() {
    clearInterval(timer);
  }

  return <div><h1>Clock</h1></div>;
}
```
**Explanation:** Timer starts in `mount()`, cleared in `cleanup()`. As soon as the component unmounts, the timer stops — no memory leak.

**Example 2: Removing an event listener**
```turbex
fn ScrollTracker(props) {
  useState(ScrollY, setScrollY, 0);

  mount() {
    window.addEventListener("scroll", handleScroll);
  }

  cleanup() {
    window.removeEventListener("scroll", handleScroll);
  }

  fn handleScroll() {
    setScrollY(window.scrollY);
  }

  return (
    <div>
      <p>Scroll position: {ScrollY}px</p>
    </div>
  );
}
```
**Explanation:** The scroll listener is added in `mount()` and removed in `cleanup()`. Best practice.

**Example 3: Closing a WebSocket connection**
```turbex
fn LiveChat(props) {
  useState(Messages, setMessages, []);

  mount() {
    va socket = new WebSocket("wss://chat.example.com");
    socket.onmessage = (event) => {
      setMessages([...Messages, event.data]);
    };
  }

  cleanup() {
    socket.close();
  }

  return (
    <div>
      <div loop={Messages as msg}>
        <p>{msg}</p>
      </div>
    </div>
  );
}
```
**Explanation:** WebSocket opens in `mount()` and closes in `cleanup()`. Connection closes on unmount — server resources freed.

**Example 4: Multiple cleanup actions**
```turbex
fn Dashboard(props) {
  mount() {
    va timer = setInterval(fetchStats, 5000);
    window.addEventListener("resize", handleResize);
    va subscription = eventBus.subscribe("update", handleUpdate);
  }

  cleanup() {
    clearInterval(timer);
    window.removeEventListener("resize", handleResize);
    subscription.unsubscribe();
  }

  return <div><h1>Dashboard</h1></div>;
}
```
**Explanation:** Multiple teardown actions in one `cleanup()`. Everything is cleaned up when the component unmounts.

**"When to use it?"**
- When you created a resource in `mount()`
- When clearing timers or intervals
- When removing event listeners
- When closing connections (WebSocket, SSE)
- When canceling subscriptions

---

### 6.3 `watch("key", callback)` — Watch Hook

**"What is it?"**
`watch()` is a Turbex hook that **observes changes to a specific state key** and runs a callback when that key changes. Similar to React's `useEffect` with dependencies, but targeted — you specify exactly which state to watch.

**"How does it make your life easier?"**
In React, you must include the state in the `useEffect` dependency array, and forgetting it causes stale data or infinite loops. In Turbex, `watch("Query", (value) => { ... })` — you clearly specify which state to watch. And the callback receives the **new value** — no need to compare.

**Syntax:**
```turbex
watch("StateKey", (newValue) => {
  // Logic
});
```

**Example 1: Search API call**
```turbex
fn SearchPage(props) {
  useState(Query, setQuery, "");
  useState(Results, setResults, []);

  watch("Query", (newQuery) => {
    if (newQuery.length > 2) {
      fetch(`/api/search?q=${newQuery}`)
        .then(res => res.json())
        .then(data => setResults(data));
    }
  });

  return (
    <div>
      <input cue={(e) => setQuery(e.target.value)} placeholder="Search..." />
      <div loop={Results as result}>
        <p>{result.title}</p>
      </div>
    </div>
  );
}
```
**Explanation:** When `Query` changes, the `watch` callback runs. If the query is longer than 2 characters, an API call is made. Not every keystroke triggers an API call — only valid lengths.

**Example 2: Console logging**
```turbex
fn App(props) {
  useState(Count, setCount, 0);

  watch("Count", (newValue) => {
    console.log("Count changed to:", newValue);
  });

  return (
    <div>
      <p>Count: {Count}</p>
      <button cue={() => setCount(Count + 1)}>+1</button>
    </div>
  );
}
```
**Explanation:** Every time `Count` changes, it logs to the console. Useful for debugging.

**Example 3: Side effect (localStorage save)**
```turbex
fn ThemeSwitcher(props) {
  useState(Theme, setTheme, "light");

  watch("Theme", (newTheme) => {
    localStorage.setItem("theme", newTheme);
    document.body.className = newTheme;
  });

  return (
    <div>
      <button cue={() => setTheme(Theme === "light" ? "dark" : "light")}>
        Switch to {Theme === "light" ? "Dark" : "Light"}
      </button>
    </div>
  );
}
```
**Explanation:** When `Theme` changes, it saves to localStorage and updates the body class. A clean way to handle side effects.

**Example 4: Multiple watches**
```turbex
fn UserForm(props) {
  useState(FirstName, setFirstName, "");
  useState(LastName, setLastName, "");
  useState(Email, setEmail, "");

  watch("FirstName", (val) => console.log("First name:", val));
  watch("LastName", (val) => console.log("Last name:", val));
  watch("Email", (val) => console.log("Email:", val));

  return (
    <form>
      <input cue={(e) => setFirstName(e.target.value)} placeholder="First Name" />
      <input cue={(e) => setLastName(e.target.value)} placeholder="Last Name" />
      <input cue={(e) => setEmail(e.target.value)} placeholder="Email" />
    </form>
  );
}
```
**Explanation:** Each state has its own watch. Every change logs the relevant value. Multiple watches in one component — very easy.

**"When to use it?"**
- When running a side effect on state change
- When making debounced API calls on search input
- When saving to localStorage/sessionStorage
- When sending analytics events
- When logging something on value change

---

### 6.4 `grab(selector)` — Element Grab

**"What is it?"**
`grab()` is a Turbex function that **quickly selects a DOM element** — like `document.querySelector()`. Write `grab("#submit-btn")` and you get the button element.

**"How does it make your life easier?"**
`document.querySelector("#submit-btn")` is long and repeated often. `grab("#submit-btn")` is short and readable. And it stays consistent with Turbex style — everything uses Turbex keywords.

**Syntax:**
```turbex
grab("#selector")
grab(".selector")
grab("tagName")
```

**Example 1: Focusing an element**
```turbex
fn SearchPage(props) {
  mount() {
    va searchInput = grab("#search-input");
    searchInput.focus();
  }

  return (
    <div>
      <input id="search-input" placeholder="Search..." />
    </div>
  );
}
```
**Explanation:** In `mount()`, `grab` finds the input element and `.focus()` is called. The input is focused as soon as the component loads.

**Example 2: Scroll to element**
```turbex
fn ArticlePage(props) {
  fn scrollToComments() {
    va commentsSection = grab("#comments");
    commentsSection.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div>
      <article>
        <h1>Article Title</h1>
        <p>Article content...</p>
        <button cue={scrollToComments}>Go to Comments</button>
      </article>
      <section id="comments">
        <h2>Comments</h2>
      </section>
    </div>
  );
}
```
**Explanation:** Clicking the button smoothly scrolls to the comments section. `grab` finds the element and `scrollIntoView` is called.

**Example 3: Reading an element's value**
```turbex
fn FormPage(props) {
  fn handleSubmit() {
    va emailInput = grab("#email");
    va passwordInput = grab("#password");
    console.log("Email:", emailInput.value);
    console.log("Password:", passwordInput.value);
  }

  return (
    <form cue={handleSubmit}>
      <input id="email" type="email" placeholder="Email" />
      <input id="password" type="password" placeholder="Password" />
      <button type="submit">Submit</button>
    </form>
  );
}
```
**Explanation:** On form submit, `grab` reads input values. (Note: a state-based approach also exists, but `grab` is for direct DOM access.)

**Example 4: Multiple elements (like querySelectorAll)**
```turbex
fn ThemePage(props) {
  fn applyDarkTheme() {
    va cards = grab(".card");
    cards.forEach(card => {
      card.style.background = "#333";
      card.style.color = "#fff";
    });
  }

  return (
    <div>
      <button cue={applyDarkTheme}>Apply Dark Theme</button>
      <div class="card">Card 1</div>
      <div class="card">Card 2</div>
      <div class="card">Card 3</div>
    </div>
  );
}
```
**Explanation:** `grab(".card")` gets all cards, then styles are changed manually. (This is manual DOM manipulation — state-based approach is recommended, but `grab` also works.)

**"When to use it?"**
- When directly manipulating a DOM element
- When focusing, scrolling, or accessing element properties
- When a state-based approach doesn't fit
- When integrating with third-party DOM libraries

---

### 6.5 `Global("key")` (Shortcut: `g`) — Global State Read

**"What is it?"**
`Global("key")` is a Turbex function that reads **globally shared state**. This state is **accessible in all components**, and whenever it changes, all components using it **automatically re-render**.

**"How does it make your life easier?"**
In React, global state requires Context API, Redux, or Zustand — setup, providers, imported hooks. In Turbex, just `Global("theme")` — **that's it**. And when state changes, all subscribed components update automatically.

**Syntax:**
```turbex
va value = Global("key");
```

**Example 1: Reading theme**
```turbex
fn Header(props) {
  va theme = Global("theme");

  return (
    <header class={theme}>
      <h1>My App</h1>
    </header>
  );
}
```
**Explanation:** `theme` is read from global state. Whenever `theme` changes, `Header` re-renders with the new class.

**Example 2: Reading current user**
```turbex
fn UserProfile(props) {
  va currentUser = Global("currentUser");

  return (
    <div>
      <h2>Welcome, {currentUser?.name || "Guest"}</h2>
      <p>Email: {currentUser?.email}</p>
    </div>
  );
}
```
**Explanation:** `currentUser` is read from global state. If logged in, the name shows; otherwise "Guest".

**Example 3: Reading cart count**
```turbex
fn Navbar(props) {
  va cartCount = Global("cartCount");

  return (
    <nav>
      <jump to="/">Home</jump>
      <jump to="/cart">
        Cart ({cartCount})
      </jump>
    </nav>
  );
}
```
**Explanation:** Cart count comes from global state. When an item is added, `cartCount` changes and the navbar updates automatically.

**Example 4: Multiple global states in one component**
```turbex
fn Dashboard(props) {
  va theme = Global("theme");
  va currentUser = Global("currentUser");
  va notifications = Global("notifications");

  return (
    <div class={theme}>
      <h1>Dashboard</h1>
      <p>User: {currentUser?.name}</p>
      <p>Notifications: {notifications?.length || 0}</p>
    </div>
  );
}
```
**Explanation:** Multiple global states in one component. All independent, all re-render on change.

**"When to use it?"**
- When state must be shared across components (theme, user, language)
- When sharing data between components
- When login state is needed everywhere
- When cart, notifications, or settings are global

---

### 6.6 `Send("key", value)` — Send Local State

**"What is it?"**
`Send("key", value)` is a Turbex function that **sends/updates local state values**. It's like a `useState` setter function but in key-value style. Write `Send("UserName", "Ali")` and the state updates.

**"How does it make your life easier?"**
In some situations, specifying the state key directly is useful — dynamic keys, form fields, or managing multiple states at once. `Send` updates state via key-value pairs — very simple.

**Syntax:**
```turbex
Send("key", value);
```

**Example 1: Simple state update**
```turbex
fn App(props) {
  useState(UserName, setUserName, "");

  fn handleSetName() {
    Send("UserName", "Ali");
  }

  return (
    <div>
      <p>Name: {UserName}</p>
      <button cue={handleSetName}>Set Name</button>
    </div>
  );
}
```
**Explanation:** Clicking the button calls `Send("UserName", "Ali")` — state updates. Key-value pair instead of a setter function.

**Example 2: Updating form fields**
```turbex
fn UserForm(props) {
  useState(FirstName, setFirstName, "");
  useState(LastName, setLastName, "");
  useState(Email, setEmail, "");

  fn handleInput(fieldName, value) {
    Send(fieldName, value);
  }

  return (
    <form>
      <input cue={(e) => handleInput("FirstName", e.target.value)} placeholder="First Name" />
      <input cue={(e) => handleInput("LastName", e.target.value)} placeholder="Last Name" />
      <input cue={(e) => handleInput("Email", e.target.value)} placeholder="Email" />
    </form>
  );
}
```
**Explanation:** `Send` is called with a dynamic field name. One function updates multiple fields.

**Example 3: Updating multiple states**
```turbex
fn App(props) {
  useState(Count, setCount, 0);
  useState(Total, setTotal, 0);

  fn increment() {
    Send("Count", Count + 1);
    Send("Total", Total + 10);
  }

  return (
    <div>
      <p>Count: {Count}</p>
      <p>Total: {Total}</p>
      <button cue={increment}>Increment Both</button>
    </div>
  );
}
```
**Explanation:** One click updates two states — `Count` and `Total`. Separate `Send` calls for each.

**Example 4: Reset form**
```turbex
fn ContactForm(props) {
  useState(Name, setName, "");
  useState(Email, setEmail, "");
  useState(Message, setMessage, "");

  fn resetForm() {
    Send("Name", "");
    Send("Email", "");
    Send("Message", "");
  }

  return (
    <form>
      <input cue={(e) => setName(e.target.value)} value={Name} placeholder="Name" />
      <input cue={(e) => setEmail(e.target.value)} value={Email} placeholder="Email" />
      <textarea cue={(e) => setMessage(e.target.value)} value={Message} />
      <button cue={resetForm}>Reset</button>
    </form>
  );
}
```
**Explanation:** The reset button updates all three states to empty strings. `Send` resets multiple states at once.

**"When to use it?"**
- When updating state with a dynamic key
- When updating multiple states at once
- When managing form fields with key-value pairs
- When building reset functionality

---

### 6.7 `Send:Global("key", value)` — Update Global State

**"What is it?"**
`Send:Global("key", value)` is a Turbex function that **updates global state**. And when global state updates, **all components using it automatically re-render**. It's the partner to `Global()` — `Global` reads, `Send:Global` writes.

**"How does it make your life easier?"**
In React, updating global state requires Redux dispatch, Context providers, or Zustand setters. In Turbex, just `Send:Global("theme", "dark")` — **that's it**. And all components update automatically. No providers, no dispatch, no boilerplate.

**Syntax:**
```turbex
Send:Global("key", value);
```

**Example 1: Changing theme**
```turbex
fn ThemeToggle(props) {
  va theme = Global("theme");

  return (
    <button cue={() => Send:Global("theme", theme === "dark" ? "light" : "dark")}>
      Switch to {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
```
**Explanation:** Clicking the button changes global theme. Any component using `Global("theme")` re-renders.

**Example 2: Logging in a user**
```turbex
fn LoginPage(props) {
  useState(Email, setEmail, "");
  useState(Password, setPassword, "");

  fn handleLogin() {
    Send:Global("currentUser", { name: "Ali", email: Email });
    Send:Global("isLoggedIn", true);
  }

  return (
    <div>
      <input cue={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input cue={(e) => setPassword(e.target.value)} type="password" placeholder="Password" />
      <button cue={handleLogin}>Login</button>
    </div>
  );
}
```
**Explanation:** On login, both `currentUser` and `isLoggedIn` global states update. Header, dashboard — all update automatically.

**Example 3: Adding an item to cart**
```turbex
fn ProductCard(props) {
  va cart = Global("cart");

  fn addToCart() {
    Send:Global("cart", [...cart, props.product]);
    Send:Global("cartCount", cart.length + 1);
  }

  return (
    <div class="card">
      <h3>{props.product.name}</h3>
      <p>Rs. {props.product.price}</p>
      <button cue={addToCart}>Add to Cart</button>
    </div>
  );
}
```
**Explanation:** Clicking "Add to Cart" adds the product to the cart array. The navbar cart count updates automatically.

**Example 4: Changing language**
```turbex
fn LanguageSwitcher(props) {
  va language = Global("language");

  return (
    <div>
      <button cue={() => Send:Global("language", "en")}>
        English
      </button>
      <button cue={() => Send:Global("language", "ur")}>
        Urdu
      </button>
      <button cue={() => Send:Global("language", "ar")}>
        Arabic
      </button>
      <p>Current: {language}</p>
    </div>
  );
}
```
**Explanation:** Changing the language immediately updates any text based on `Global("language")`.

**Example 5: Logging out**
```turbex
fn Header(props) {
  va currentUser = Global("currentUser");
  va isLoggedIn = Global("isLoggedIn");

  fn logout() {
    Send:Global("currentUser", null);
    Send:Global("isLoggedIn", false);
  }

  return (
    <header>
      {isLoggedIn ? (
        <div>
          <span>Welcome, {currentUser.name}</span>
          <button cue={logout}>Logout</button>
        </div>
      ) : (
        <jump to="/login">Login</jump>
      )}
    </header>
  );
}
```
**Explanation:** Clicking logout sets `currentUser` to null and `isLoggedIn` to false. The header automatically switches to showing the login link.

**"When to use it?"**
- When updating global state (theme, user, cart)
- When handling login/logout
- When changing shared settings (language, currency)
- When adding/removing notifications
- When changing any global value used by multiple components

---

## SECTION 7: HTML TAGS REFERENCE

**"What is this section?"**
The Turbex extension includes **ready-made snippets** for common HTML tags. Type the tag name and press Tab — the complete tag structure appears. Each tag comes with useful attributes pre-filled.

**"How does it make your life easier?"**
Writing HTML tags manually takes time — typing `<button cue={handler}>Click Me</button>` fully. With snippets, just type `button` and press Tab — the complete structure appears. And `cue` is already included — event binding ready.

**Complete Reference Table:**

| Tag | Snippet (on Tab) | Description | When to use |
|-----|------------------|-------------|-------------|
| `div` | `<div class="container">$0</div>` | Layout container | Blocks, sections, cards |
| `span` | `<span>Text</span>` | Inline container | Highlighting text inline |
| `p` | `<p>Paragraph</p>` | Paragraph | Normal text |
| `h1` | `<h1>Heading 1</h1>` | Top-level heading | Main page title |
| `h2` | `<h2>Heading 2</h2>` | Second-level heading | Section titles |
| `button` | `<button cue={handler}>Click Me</button>` | Button (cue auto) | Click actions |
| `input` | `<input type="text" placeholder="Enter value" />` | Input field | Text, email, password inputs |
| `label` | `<label>Label</label>` | Input label | Label next to inputs |
| `form` | `<form cue={onSubmit}>$0</form>` | Form (cue auto) | Form submission |
| `a` | `<a href="#">Link</a>` | Anchor link | External links |
| `img` | `<img src="url" alt="image" />` | Image | Displaying images |
| `ul` | `<ul><li>Item</li></ul>` | Unordered list | Bullet lists |
| `li` | `<li>Item</li>` | List item | Items in a list |
| `section` | `<section>$0</section>` | Content section | Page sections |
| `header` | `<header>$0</header>` | Page header | Top navigation |
| `footer` | `<footer>$0</footer>` | Page footer | Bottom info |

**Example 1: Button with click handler**
```turbex
<button cue={() => console.log("Clicked!")}>
  Click Me
</button>
```
**Explanation:** The `button` snippet provides the `cue` attribute ready. Just add your handler function.

**Example 2: Form with submit**
```turbex
<form cue={handleSubmit}>
  <label>Email</label>
  <input type="email" placeholder="Enter email" />
  <button type="submit">Submit</button>
</form>
```
**Explanation:** The `form` snippet already includes `cue`. Use `label`, `input`, and `button` snippets to build the full form.

**Example 3: List with items**
```turbex
<ul>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
</ul>
```
**Explanation:** `ul` snippet builds the list structure, `li` snippet adds items. Or use `loop` for dynamic lists.

**Example 4: Image with alt**
```turbex
<img src="https://example.com/image.jpg" alt="Product image" />
```
**Explanation:** The `img` snippet includes `src` and `alt` ready. Just add your URLs.

**"When to use it?"**
- Whenever writing any HTML tag
- When saving time (snippets give complete structure)
- When you don't remember attributes (they're pre-filled)
- When you want consistent code style

---

## SECTION 8: CSS PROPERTIES REFERENCE

**"What is this section?"**
The Turbex extension includes **snippets for common CSS properties**. Type the property name and press Tab — the property and common values appear. Select a value from a dropdown.

**"How does it make your life easier?"**
Remembering CSS properties and their values is hard — what are the values for `justify-content`? What are the options for `flex-direction`? Snippets give you a dropdown of options — select and the property is complete. **Prevents typos, no memorization needed.**

**Complete Reference Table:**

| Property | Options / Default | Description | When to use |
|----------|-------------------|-------------|-------------|
| `display` | `flex, grid, block, inline-block, none` | Layout flow | Choosing a layout system |
| `flex-direction` | `row, column, row-reverse, column-reverse` | Flex main axis | Direction of flex items |
| `justify-content` | `center, space-between, flex-start, flex-end, space-around` | Main axis alignment | Horizontal (or vertical) alignment |
| `align-items` | `center, stretch, flex-start, flex-end, baseline` | Cross axis alignment | Vertical (or horizontal) alignment |
| `gap` | `12px` | Spacing between items | Space between grid/flex items |
| `padding` | `16px` | Inner spacing | Space inside an element |
| `margin` | `0` | Outer spacing | Space outside an element |
| `width` | `100%` | Element width | Setting width |
| `height` | `auto` | Element height | Setting height |
| `background` | `#ffffff` | Background color/image | Setting background |
| `color` | `#000000` | Text color | Text color |
| `border` | `1px solid #ccc` | Border styling | Adding a border |
| `border-radius` | `8px` | Rounded corners | Rounding corners |
| `font-size` | `16px` | Text size | Text size |
| `position` | `relative, absolute, fixed, sticky, static` | Positioning | Element positioning |

**Example 1: Flex container**
```css
.container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}
```
**Explanation:** `display: flex` makes a flex container. `flex-direction: row` lays items horizontally. `justify-content` and `align-items` handle alignment. `gap` adds spacing.

**Example 2: Card styling**
```css
.card {
  padding: 16px;
  margin: 8px;
  background: #ffffff;
  border: 1px solid #ccc;
  border-radius: 8px;
}
```
**Explanation:** Common properties for a card. Select values from snippets.

**Example 3: Centered content**
```css
.center {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
```
**Explanation:** Full-screen centered content. `display: flex` + both alignments center.

**Example 4: Typography**
```css
.title {
  font-size: 24px;
  color: #333333;
  margin: 0 0 16px 0;
}
```
**Explanation:** Title styling. `font-size`, `color`, `margin` — all from snippets.

**"When to use it?"**
- When writing CSS
- When using common properties repeatedly
- When you don't want to remember values
- When you want consistent CSS style

---

## SECTION 9: COMPLETE EXAMPLES (Full Working Apps)

**"What is this section?"**
This section contains 5 complete working examples — from start to finish. Each example is a real use case you can copy-paste and run. Every example includes an explanation of how it works.

**"How does it make your life easier?"**
Learning individual keywords in documentation is one thing, but combining them into a full app is another. These examples show how all keywords work together. You can use them as a base to start your own projects.

---

### Example 1: Counter App (Simplest)

```turbex
// File: Counter.tbx
fn Counter(props) {
  useState(Count, setCount, 0);
  derived Double = Count * 2;

  return (
    <div class="counter">
      <h1>Turbex Counter</h1>
      <h2>Count: {Count}</h2>
      <p>Double: {Double}</p>
      <div class="buttons">
        <button cue={() => setCount(Count + 1)}>+1</button>
        <button cue={() => setCount(Count - 1)}>-1</button>
        <button cue={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}
```

**Explanation:**
- `useState(Count, setCount, 0)` — creates state with initial value 0
- `derived Double = Count * 2` — computed value that updates automatically
- `<button cue={...}>` — binds click handlers
- `{Count}` and `{Double}` — display values in the UI

**What this example teaches:** `useState`, `derived`, `cue`, and basic UI. The first example every developer should try.

---

### Example 2: User List with Pagination (API Data)

```turbex
// File: UserList.tbx
fn UserList(props) {
  fetch users = {
    url: "https://jsonplaceholder.typicode.com/users",
    paginate: { page: 1, limit: 5 }
  }

  return (
    <div class="users-page">
      <h1>All Users</h1>

      <Loading check={users}>
        <p>Loading users...</p>
      </Loading>

      <Error check={users}>
        <p>Failed to load users. Check your internet.</p>
      </Error>

      <RFV check={users}>
        <ul class="user-list" loop={users.data as user}>
          <li class="user-item">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
            <jump to={`/users/${user.id}`}>View Details</jump>
          </li>
        </ul>
        <Pager check={users} />
      </RFV>
    </div>
  );
}
```

**Explanation:**
- `fetch users = { url, paginate }` — API call setup with pagination
- `<Loading check={users}>` — while loading
- `<Error check={users}>` — if it fails
- `<RFV check={users}>` — when data is ready
- `loop={users.data as user}` — a list item for each user
- `<Pager check={users} />` — pagination buttons
- `<jump to={...}>` — link to user detail page

**What this example teaches:** The complete API data fetching pattern — `fetch` + `Loading` + `Error` + `RFV` + `loop` + `Pager`. Used in 90% of real-world apps.

---

### Example 3: Login Form with Protected Route

```turbex
// File: LoginPage.tbx
fn LoginPage(props) {
  useState(Email, setEmail, "");
  useState(Password, setPassword, "");
  useState(IsLoading, setIsLoading, false);

  fn handleLogin() {
    setIsLoading(true);
    // Make API call
    setTimeout(() => {
      Send:Global("currentUser", { name: "Ali", email: Email });
      Send:Global("isLoggedIn", true);
      setIsLoading(false);
    }, 1000);
  }

  return (
    <div class="login-page">
      <h1>Login</h1>
      <form cue={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          cue={(e) => setEmail(e.target.value)}
          value={Email}
        />
        <input
          type="password"
          placeholder="Password"
          cue={(e) => setPassword(e.target.value)}
          value={Password}
        />
        <button type="submit">
          {IsLoading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

// File: Dashboard.tbx
fn Dashboard(props) {
  va currentUser = Global("currentUser");
  va isLoggedIn = Global("isLoggedIn");

  return (
    <guard if={isLoggedIn} protected={to="/login"}>
      <div class="dashboard">
        <h1>Dashboard</h1>
        <p>Welcome back, {currentUser?.name}!</p>
      </div>
    </guard>
  );
}
```

**Explanation:**
- `LoginPage` has the form and login logic
- `handleLogin` updates global state (`Send:Global`)
- `Dashboard` is protected via `<guard>`
- If not logged in, redirects to `/login`
- Reads current user via `Global()`

**What this example teaches:** Authentication flow — login form, global state, protected routes. A common pattern in real apps.

---

### Example 4: Global Theme System

```turbex
// File: App.tbx
fn App(props) {
  va theme = Global("theme");

  mount() {
    Send:Global("theme", "light");
  }

  return (
    <div class={`app ${theme}`}>
      <header class="header">
        <h1>My App</h1>
        <ThemeToggle />
      </header>
      <main>
        <route path="/" view={HomePage} />
        <route path="/about" view={AboutPage} />
      </main>
    </div>
  );
}

// File: ThemeToggle.tbx
fn ThemeToggle(props) {
  va theme = Global("theme");

  return (
    <button
      class="theme-toggle"
      cue={() => Send:Global("theme", theme === "dark" ? "light" : "dark")}
    >
      Switch to {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}

// File: HomePage.tbx
fn HomePage(props) {
  va theme = Global("theme");

  return (
    <div class={`home-page ${theme}`}>
      <h2>Welcome to Home</h2>
      <p>Current theme: {theme}</p>
    </div>
  );
}
```

**Explanation:**
- `App` sets initial theme in `mount()`
- `ThemeToggle` changes theme
- Every component reads theme via `Global("theme")`
- When theme changes, all components re-render

**What this example teaches:** Global state management — set once, use everywhere. Theme, language, user — all handled this way.

---

### Example 5: Todo App (Complete CRUD)

```turbex
// File: TodoApp.tbx
fn TodoApp(props) {
  useState(Todos, setTodos, [
    { id: 1, text: "Learn Turbex", done: false },
    { id: 2, text: "Build a project", done: false }
  ]);
  useState(NewTodo, setNewTodo, "");
  derived TotalTodos = Todos.length;
  derived CompletedTodos = Todos.filter(t => t.done).length;

  fn addTodo() {
    if (NewTodo.trim()) {
      setTodos([...Todos, {
        id: Date.now(),
        text: NewTodo,
        done: false
      }]);
      setNewTodo("");
    }
  }

  fn toggleTodo(id) {
    setTodos(Todos.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  }

  fn deleteTodo(id) {
    setTodos(Todos.filter(t => t.id !== id));
  }

  return (
    <div class="todo-app">
      <h1>Todo List</h1>
      <p>Total: {TotalTodos} | Completed: {CompletedTodos}</p>

      <div class="add-todo">
        <input
          placeholder="New todo..."
          cue={(e) => setNewTodo(e.target.value)}
          value={NewTodo}
        />
        <button cue={addTodo}>Add</button>
      </div>

      <ul class="todo-list" loop={Todos as todo}>
        <li class={todo.done ? "done" : ""}>
          <input
            type="checkbox"
            cue={() => toggleTodo(todo.id)}
            checked={todo.done}
          />
          <span>{todo.text}</span>
          <button cue={() => deleteTodo(todo.id)}>Delete</button>
        </li>
      </ul>
    </div>
  );
}
```

**Explanation:**
- `useState` for todos array and new todo text
- `derived` for total and completed count
- `addTodo` — adds a new todo
- `toggleTodo` — toggles done/undone
- `deleteTodo` — deletes a todo
- `loop` renders each todo
- `cue` binds all events

**What this example teaches:** Complete CRUD app — add, read, update, delete. State management, derived values, event handling, loop — all together.

---

## SECTION 10: CHEAT SHEET (Quick Reference)

**"What is this section?"**
The entire Turbex on one page — all keywords, tags, and functions at a glance. For printing or quick lookup when you forget something.

**Core Keywords:**

| Keyword | Shortcut | Purpose | Example |
|---------|----------|---------|---------|
| `va` | — | Variable (compiles to `let`) | `va count = 0;` |
| `fn` | — | Component function | `fn App(props) { ... }` |
| `useState` | `u` | Reactive state | `useState(Count, setCount, 0);` |
| `derived` | `d` | Computed state | `derived Total = Price * Qty;` |
| `fetch` | `f` | Async data fetching | `fetch users = { url: "..." }` |

**UI Tags:**

| Tag | Purpose | Example |
|-----|---------|---------|
| `<Loading>` | Loading state | `<Loading check={data}>...</Loading>` |
| `<Error>` | Error state | `<Error check={data}>...</Error>` |
| `<RFV>` | Main UI (success) | `<RFV check={data}>...</RFV>` |
| `<Pager>` | Pagination | `<Pager check={data} />` |
| `loop` (attr) | Loop over array | `<div loop={items as item}>...</div>` |
| `cue` (attr) | Event listener | `<button cue={handler}>...</button>` |

**Routing:**

| Tag | Purpose | Example |
|-----|---------|---------|
| `<route>` | Register route | `<route path="/" view={Home} />` |
| `<jump>` | Internal navigation | `<jump to="/about">About</jump>` |
| `<guard>` | Protected route | `<guard if={isAuth} protected={to="/login"}>` |
| `<catch>` | Error boundary | `<catch fallback={<p>Error</p>}>` |

**Lifecycle:**

| Hook | Purpose | Example |
|------|---------|---------|
| `mount()` | On component load | `mount() { console.log("Loaded"); }` |
| `cleanup()` | On component unmount | `cleanup() { clearInterval(timer); }` |
| `watch("key", cb)` | Observe state | `watch("Query", (val) => { ... });` |
| `grab(selector)` | DOM select | `grab("#submit-btn")` |

**State:**

| Function | Purpose | Example |
|----------|---------|---------|
| `Global("key")` | Read global state | `va theme = Global("theme");` |
| `Send("key", val)` | Send local state | `Send("UserName", "Ali");` |
| `Send:Global("key", val)` | Update global state | `Send:Global("theme", "dark");` |

**Event Mapping (`cue` automatically):**

| Element | Event |
|---------|-------|
| `<button>` | `onClick` |
| `<input>` | `onChange` |
| `<form>` | `onSubmit` |
| `<select>` | `onChange` |
| `<textarea>` | `onChange` |

**API Pattern (always these 3 blocks):**

```turbex
fetch data = { url: "..." }
<Loading check={data}>...</Loading>
<Error check={data}>...</Error>
<RFV check={data}>...</RFV>
```

---

## SECTION 11: FAQ (Frequently Asked Questions)

**Q1: What is the biggest difference between Turbex and React?**
A: In React, you import everything — `useState`, `useEffect`, `useMemo`, React Router, etc. In Turbex, these are all **built-in keywords** — `useState`, `derived`, `fetch`, `loop`, `cue`, `mount`, `cleanup`. And the syntax is simpler. For example, React: `const [c, setC] = useState(0)` — Turbex: `useState(C, setC, 0);`. React: `{items.map(...)}` — Turbex: `<div loop={items as item}>`.

**Q2: Do I need to write any imports?**
A: No. Turbex keywords are globally available. `va`, `fn`, `useState`, `derived`, `fetch`, `loop`, `cue`, `mount`, `cleanup`, `watch`, `grab`, `Global`, `Send`, `Send:Global` — all usable without imports.

**Q3: What's the difference between `va` and `let`?**
A: `va` compiles down to JavaScript's `let`. Functionally identical. `va` is just Turbex's custom syntax for readability — the reader immediately knows it's a variable declaration.

**Q4: Can I manually change a `derived` value?**
A: No. `derived` always computes from its dependencies. When you write `derived Total = Price * Qty`, `Total` is always `Price * Qty`. You can't manually change it. This is by design — for consistency.

**Q5: How do I change a value with the `useState` setter?**
A: Just like a normal function call: `setCount(Count + 1)` or `setUserName("Ali")`. Calling the setter updates the state and re-renders the UI.

**Q6: What's the difference between global state and local state?**
A: Local state (`useState`) only exists in that component. Global state (`Global`/`Send:Global`) is accessible in all components. Use `setState` to update local state. Use `Send:Global` to update global state. When global state changes, all subscribed components re-render.

**Q7: Which event gets attached by `cue`?**
A: Based on the element: `<button>` â†’ `onClick`, `<input>` â†’ `onChange`, `<form>` â†’ `onSubmit`, `<select>` â†’ `onChange`, `<textarea>` â†’ `onChange`. The compiler figures it out automatically — you don't need to remember event types.

**Q8: What do I write after `as` in `loop`?**
A: Any variable name you want to use for the item. For example, `loop={users as user}` — use `{user.name}` inside. `loop={products as product}` — use `{product.price}`. The name after `as` is up to you.

**Q9: What's the difference between `<jump>` and `<a>`?**
A: `<jump>` is for internal Turbex routes — no page reload, SPA navigation. `<a>` is for external links — normal HTML behavior. Use `<jump>` for internal pages, `<a>` for external websites.

**Q10: When should I use `<guard>`?**
A: When you want certain content to show only under a certain condition — like a dashboard only for logged-in users. If the `if` condition is true, content renders; if false, redirects to the `protected` path. Perfect for auth-protected pages.

**Q11: When should I use `<catch>` error boundary?**
A: When you want a component error not to crash the whole app — show a fallback UI instead. Use it as a safety net around complex components. Use `<Error>` for API errors, and `<catch>` for rendering errors.

**Q12: What's the difference between `watch` and `derived`?**
A: `derived` **calculates a value** (has a return value). `watch` **runs a side effect** when a value changes (no return value). For example: `derived Total = Price * Qty` — calculates a value. `watch("Query", (val) => console.log(val))` — side effect (logging, API call, etc.).

**Q13: When should I use `mount` and `cleanup`?**
A: `mount()` — when you need to do something as soon as the component loads (initialization, event listeners, timers). `cleanup()` — when you need teardown when the component unmounts (clear timers, remove listeners, close connections). Use both together — to prevent memory leaks.

**Q14: Is Turbex production-ready?**
A: Turbex is a custom framework for your project. Its capabilities are similar to React — state management, routing, API fetching, error handling. Production readiness depends on your project's requirements.

**Q15: Will Turbex code run without the extension?**
A: Yes. The extension only improves the development experience (auto-completion, hover info, snippets). Turbex code compiles without it. But development is 10x faster with the extension.

**Q16: How do I create a new component?**
A: Create a `.tbx` file (e.g., `MyComponent.tbx`). Type `fn` and press Tab — a component template appears, with the component name automatically taken from the file name. Write HTML and logic inside. Done.

**Q17: How do I do pagination with an API call?**
A: Add `paginate: { page: 1, limit: 10 }` to `fetch`. Then place `<Pager check={data} />` inside `<RFV>`. Done — pagination buttons are built automatically.

**Q18: How do I make multiple API calls in one component?**
A: Write as many `fetch` declarations as you need. Each `fetch` has its own independent `data`, `loading`, `error`, and `page`. Use separate `<Loading>`, `<Error>`, and `<RFV>` blocks for each.

**Q19: How do I handle form submission?**
A: Use `<form cue={handleSubmit}>` — `cue` automatically attaches `onSubmit`. For inputs, use `cue={(e) => setField(e.target.value)}` — automatically `onChange`. Keep the button as `type="submit"`.

**Q20: What's the difference between an error boundary and an API error?**
A: API error (`<Error>`) — when a network call fails (404, 500, timeout). Rendering error (`<catch>`) — when code crashes while rendering a component (null access, undefined). They are different — use both.

---

**End of English Version.**