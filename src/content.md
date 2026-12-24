# 🎯 COMPLETE PROMPT FOR AI — Turbex Documentation Website

Bhai, yeh ek hi complete text hai. Isko copy karke AI ko de do — woh samajh jayega ke kya banana hai aur kaise banana hai. Har cheez is text mein hai.

---

## 📌 PROMPT START (Yahan se copy karein)

---

**TASK:** Ek complete, modern documentation website banao **"Turbex"** naam ki frontend library ke liye. Yeh library JavaScript ko HTML jaisa readable banati hai. Website learning-focused hai — jo bhi developer Turbex seekhna chahe, usko har cheez aasan se aasan tareeqe se samajh aani chahiye.

**LANGUAGE:** Website ka content **Roman Urdu + English mix** mein ho (jaise Pakistani developers samajhte hain). Code blocks English mein. Explanation Roman Urdu mein. Har cheez bilkul beginner-friendly ho — bilkul zero se samjhao.

**STYLE:** Bilkul React docs / Tailwind docs jaisi clean, modern documentation. Sidebar navigation, search bar, copy button har code block par, dark/light theme toggle.

**STRUCTURE:**

Website mein yeh sections hon (sidebar mein isi order mein):

1. Introduction (Home)
2. Installation & Setup
3. Core Keywords (`va`, `fn`, `useState`, `derived`, `fetch`)
4. UI Primitives (`Loading`, `Error`, `RFV`, `Pager`, `loop`, `cue`)
5. Routing (`route`, `jump`, `guard`, `catch`)
6. Lifecycle (`mount`, `cleanup`, `watch`, `grab`)
7. State Management (`Global`, `Send`, `Send:Global`)
8. HTML Tags Reference
9. CSS Properties Reference
10. Complete Examples
11. Cheat Sheet
12. FAQ

**Har topic ke liye yeh 5 cheezein ZAROORI hain:**
1. **"Yeh kya hai?"** — Ek simple paragraph mein, bilkul aasan alfaaz mein
2. **"Yeh aapki zindagi aasan kaise banata hai?"** — Benefit/faida clearly likha ho
3. **Syntax** — Code block mein
4. **3 se 4 Working Examples** — Har example alag use case ke liye, aur har example ke saath chhoti explanation
5. **"Kab use karein?"** — Use cases list

Ab main poori content deta hun — AI ko yeh sab website par design karna hai:

---

## SECTION 1: INTRODUCTION (HOME PAGE)

**Hero Title:** Turbex — JavaScript ko HTML jaisa likho

**Hero Subtitle:** Ek modern, simple aur powerful frontend library jo aapke code ko clean rakhti hai. Koi imports nahi, koi boilerplate nahi — bas likho aur chalao.

**Hero Description:**
Turbex ek custom frontend framework hai jo React ki tarah reactive UI banata hai, lekin syntax bilkul simple aur readable rakhta hai. Aapko `import React from 'react'` likhne ki zaroorat nahi. Aapko `useState` import karne ki zaroorat nahi. Aapko `.map()` likhne ki zaroorat nahi. Bas Turbex ke keywords likho — `va`, `fn`, `useState`, `derived`, `fetch`, `loop`, `cue` — aur Turbex baaki sab khud handle kar leta hai.

**Aasan alfaaz mein:** Socho React mein aapko har cheez import karni padti hai, phir JSX mein `.map()` likhna padta hai, phir `useEffect` ke dependencies yaad rakhne padte hain. Turbex mein yeh sab **pehle se bana hua** hai. Aap sirf apna UI aur logic likho — baaki compiler khud samajh jata hai.

**Key Features (6 cards on homepage):**

1. **⚡ Zero Boilerplate** — Koi `import React` nahi, koi `export default` nahi. Sirf `fn` likho aur component ban gaya.

2. **🎯 Custom Keywords** — `va` variable ke liye, `fn` component ke liye, `useState` state ke liye, `derived` computed value ke liye, `fetch` API data ke liye. Sab kuch built-in.

3. **🔄 Built-in Routing** — `route`, `jump`, `guard`, `catch` — yeh sab pehle se library mein hain. Alag router install karne ki zaroorat nahi.

4. **📦 Built-in API Fetching** — `fetch` keyword likho, aur loading state, error state, pagination sab automatic mil jayega. Manual `useEffect` + `useState` + `try/catch` likhne ki zaroorat nahi.

5. **🎨 Smart Event Binding** — `<button cue={handler}>` likho — compiler khud `onClick` laga dega. `<input cue={handler}>` likho — compiler khud `onChange` laga dega. Aapko event types yaad rakhne ki zaroorat nahi.

6. **🧠 Reactive State Made Simple** — `useState` se state banao, `derived` se computed values banao, `Global`/`Send` se global state manage karo — sab kuch ek hi jagah.

**"Turbex vs React" — Comparison Table (homepage par):**

| Kaam | React mein | Turbex mein |
|------|-----------|-------------|
| Component banana | `function App() { return (...) }` | `fn App() { return (...) }` |
| Variable banana | `let count = 0;` | `va count = 0;` |
| State banana | `const [c, setC] = useState(0)` | `useState(C, setC, 0);` |
| Computed value | `const double = useMemo(() => c * 2, [c])` | `derived Double = C * 2;` |
| API call | `useEffect(() => { fetch... }, [])` + 3 states | `fetch data = { url: "..." }` |
| Loop | `{items.map(item => <li>{item}</li>)}` | `<li loop={items as item}>...</li>` |
| Event listener | `<button onClick={handler}>` | `<button cue={handler}>` |
| Routing | React Router install karo | `<route path="/" view={Home} />` |
| Error boundary | Class component likho | `<catch fallback={...}>...</catch>` |

**"Yeh website kaise use karein?" — Short paragraph:**
Left sidebar se topic select karein. Har topic mein aapko milega: yeh kya hai, kaise kaam karta hai, 3-4 working examples, aur kab use karna hai. Code block par copy button hai — ek click mein copy karein. Search bar use karein kisi bhi keyword ko dhoondhne ke liye.

---

## SECTION 2: INSTALLATION & SETUP

**Topic Title:** Installation & Setup — 2 Minute mein Turbex Start karein

**"Yeh kya hai?"**
Turbex ko use karna shuru karne ke liye sirf 2 cheezein chahiye: VS Code extension (auto-completion aur hover info ke liye) aur ek `.tbx` file. Bas. Koi npm install nahi, koi build setup nahi.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein aapko `npm create vite`, `npm install react react-dom`, `npm run dev` — teen commands aur 5 minute lagte hain setup mein. Turbex mein: VS Code extension install karo, `.tbx` file banao, likhna shuru karo. **Bas 30 second ka kaam hai.**

**Steps (numbered list):**

1. **VS Code install karein** — Agar pehle se nahi hai to code.visualstudio.com se download karein.
2. **Turbex extension install karein** — VS Code Extensions panel (Ctrl+Shift+X) kholein, "Turbex" search karein, Install dabayein.
3. **Nayi file banayein** — `MyComponent.tbx` naam se file banayein.
4. **Language set karein** — File khulne par bottom-right status bar mein "Plain Text" likha hoga. Us par click karein, "Turbex" select karein. Ya phir `.tbx` extension se automatically set ho jayega.
5. **Likhnay shuru karein** — `fn` likhein aur Tab dabayein — component template aa jayega.

**Extension kya deta hai (list):**

- **Auto-completion** — `va` likho, Tab dabao — `va name = value;` ban jata hai. `fn` likho, Tab dabao — complete component template ban jata hai jisme file ka naam automatically component ka naam ban jata hai.
- **Hover Documentation** — Kisi bhi keyword par mouse le jayein (jaise `useState` par), aur ek info card aayega jisme: keyword ka naam, category, detail, complete explanation, aur clean code example.
- **Smart Snippets** — Har keyword ka apna snippet hai. `u` likho → `useState(...)` aa jata hai. `d` likho → `derived` aa jata hai. `f` likho → `fetch` aa jata hai. `l` likho → `loop` aa jata hai. `c` likho → `cue` aa jata hai.
- **File-name based naming** — `UserProfile.tbx` file mein `fn` snippet use karne par `fn UserProfile(props)` automatically ban jata hai. Aapko component ka naam manually nahi likhna padta.
- **Syntax highlighting** — Turbex keywords (va, fn, useState, derived, fetch, loop, cue) alag colors mein dikhte hain.

**Example 1: Pehla Component (30 second mein)**
```turbex
// File: Hello.tbx
fn Hello(props) {
  return (
    <div>
      <h1>Hello, Turbex!</h1>
      <p>Yeh mera pehla component hai.</p>
    </div>
  );
}
```
**Explanation:** `Hello.tbx` file banayein. `fn` likhein aur Tab dabayein — `fn Hello(props)` automatically ban jayega. Andar HTML likhein. Bas — pehla component tayyar.

**Example 2: Extension ke bina bhi kaam karega**
```turbex
// Extension ke bina bhi Turbex code likh sakte hain
// Bas syntax highlighting nahi milegi, auto-completion nahi milega
// Lekin code chalega — compiler Turbex keywords samajhta hai
va userName = "Ali";
```
**Explanation:** Extension sirf aapki coding speed badhata hai (snippets, hover info). Turbex code extension ke bina bhi compile hoga. Lekin extension ke saath development 10x fast ho jati hai.

**Example 3: File naming ka faida**
```turbex
// File: ProductCard.tbx
// Ab agar aap 'fn' snippet use karein to yeh banega:
fn ProductCard(props) {
  return (
    <div class="product-card">
      <h3>{props.name}</h3>
      <p>Rs. {props.price}</p>
    </div>
  );
}
```
**Explanation:** File ka naam `ProductCard` hai, isliye `fn` snippet se component ka naam `ProductCard` automatically aa gaya. Aapko manually naam nahi likhna pada.

**Example 4: Pehla complete project**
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
**Explanation:** `App.tbx` mein ek counter component hai. `index.tbx` mein route register karte hain. Bas — aapka pehla Turbex app tayyar.

**"Kab use karein?"**
- Jab bhi aap Turbex ka naya project shuru karein
- Jab aap kisi existing project mein Turbex component add karna chahein
- Jab aap Turbex seekhna shuru karein — installation pehla step hai

---

## SECTION 3: CORE KEYWORDS

### 3.1 `va` — Variable Declaration

**"Yeh kya hai?"**
`va` Turbex ka custom keyword hai jo compile hokar JavaScript ke `let` mein badal jata hai. Matlab aap `va count = 0;` likhein, aur compiler usko `let count = 0;` bana deta hai. Bas `let` ki jagah `va` likhna hai — aur code zyada readable ho jata hai.

**"Yeh aapki zindagi aasan kaise banata hai?"**
JavaScript mein `let`, `var`, `const` — teen keywords hain jo confuse karte hain. `var` purana hai, `let` block-scoped hai, `const` reassign nahi hota. Turbex mein sirf ek keyword `va` hai — aur woh clearly variable declare karta hai. Reader ko turant samajh aa jata hai ke yeh ek variable hai. Code clean rehta hai.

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
**Explanation:** `count` number hai, `userName` string hai, `isActive` boolean hai. Yeh sab JavaScript ke `let` mein compile hote hain.

**Example 2: Expression ke saath**
```turbex
va price = 100;
va qty = 3;
va total = price * qty;
```
**Explanation:** Aap expressions bhi likh sakte hain. `total` mein `price * qty` ka result store ho jayega.

**Example 3: Component ke andar**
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
**Explanation:** Component ke andar normal variables ke liye `va` use karein. UI mein `{}` ke andar variable use kar sakte hain.

**Example 4: Constant value (const ki jagah)**
```turbex
va PI = 3.14159;
va APP_NAME = "MyApp";
// Note: Agar value change nahi karni to va hi use karein
// Compiler isko let banata hai, lekin aap change karne se bachein
```
**Explanation:** Turbex mein `va` sab ke liye hai. Agar aap value change nahi karna chahte to bhi `va` use karein — lekin change mat karein. (Future mein `const` keyword bhi aa sakta hai.)

**"Kab use karein?"**
- Jab bhi koi variable banana ho jo change ho sakta ho
- Component ke andar temporary values ke liye
- Loop ke andar index ya temp variables ke liye
- API response store karne ke liye

---

### 3.2 `fn` — Component Function

**"Yeh kya hai?"**
`fn` Turbex ka component define karne ka tareeqa hai. JavaScript ke `function` jaisa, lekin specifically UI component banane ke liye. Iske andar aap HTML, logic, state — sab kuch likh sakte hain. React ke functional component jaisa hai, lekin syntax simple.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein aapko `import React from 'react'` likhna padta hai, `export default` likhna padta hai, aur `function` keyword use karna padta hai. Turbex mein bas `fn` likho — baaki sab compiler handle kar leta hai. Aur extension ke saath `fn` likhne par component ka naam file se automatically aa jata hai.

**Syntax:**
```turbex
fn ComponentName(props) {
  return (
    <div>
      {/* UI yahan */}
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
**Explanation:** Sabse simple component. `props` optional hai — agar aapko props use nahi karne to `fn Welcome() { ... }` bhi likh sakte hain.

**Example 2: Props ke saath**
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
**Explanation:** `props` ke andar parent component se bheji gayi values aati hain. `{props.name}` likhne par name ki value render hogi.

**Example 3: State aur logic ke saath**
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
**Explanation:** Component ke andar state aur derived values bhi bana sakte hain. Yeh sab `fn` ke andar hi likha jata hai — bahar nahi.

**Example 4: Nested components (component ke andar component)**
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
**Explanation:** Aap ek component ko doosre component ke andar use kar sakte hain. `loop` se array ke har item ke liye `UserCard` render ho raha hai. Parent se props bhej sakte hain.

**"Kab use karein?"**
- Har UI component ke liye — page, card, button, form, list, sab
- Reusable UI pieces ke liye
- App ka main layout banane ke liye
- Har component jo apna logic rakhna chahta ho

---

### 3.3 `useState` (Shortcut: `u`) — Reactive State

**"Yeh kya hai?"**
`useState` component ke andar **reactive state** banane ka tareeqa hai. Matlab: aap ek value banate hain, aur jab woh value change hoti hai, UI **khud-ba-khud** update ho jata hai. Aapko manually DOM update nahi karna padta.

**"Yeh aapki zindagi aasan kaise banata hai?"**
JavaScript mein agar aap `let count = 0;` banate hain aur `count++` karte hain, to UI nahi badalta. Aapko manually `document.getElementById("count").innerText = count` likhna padta hai. React mein aap `useState` use karte hain lekin yeh import karna padta hai aur syntax complex hai: `const [count, setCount] = useState(0)`. Turbex mein sirf: `useState(Count, setCount, 0);` — bas. Aur compiler automatically ek state variable aur setter function bana deta hai.

**Syntax:**
```turbex
useState(StateName, setStateName, initialValue);
```
- `StateName` — state variable ka naam (Capital letter se shuru karein)
- `setStateName` — setter function ka naam (jo value change karega)
- `initialValue` — shuruati value

**Example 1: Counter (sabse common use case)**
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
**Explanation:** `Count` ki initial value 0 hai. `setCount(Count + 1)` se value badhti hai. Jab `Count` change hota hai, `{Count}` wala text automatically update ho jata hai. Koi manual DOM manipulation nahi.

**Example 2: Text Input (user input handle karna)**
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
      <p>Aapne likha: {Query}</p>
    </div>
  );
}
```
**Explanation:** `Query` state mein user ka typed text store hota hai. `cue` attribute se input ka change event bind hota hai. Har keystroke par `Query` update hoti hai aur `<p>` mein dikhta hai.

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
          <p>Yeh modal khul gaya!</p>
        </div>
      )}
    </div>
  );
}
```
**Explanation:** `IsOpen` boolean hai. Button click par `setIsOpen(!IsOpen)` se true/false toggle hota hai. `{IsOpen && ...}` se modal conditionally render hota hai — jab true ho tab dikhega.

**Example 4: Multiple states ek component mein**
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
**Explanation:** Ek component mein jitne state chahiye, utne `useState` likho. Har state apna alag variable aur setter rakhti hai. Yeh sab independent hain — ek change doosre ko affect nahi karta.

**"Kab use karein?"**
- Jab UI mein koi value user action se change ho (counter, input, toggle)
- Jab form inputs handle karni hon
- Jab loading/error states track karni hon
- Jab koi bhi aisi value jo change hote hi UI update karna chahein

---

### 3.4 `derived` (Shortcut: `d`) — Computed State

**"Yeh kya hai?"**
`derived` state wo value hai jo **doosri values se automatically calculate** hoti hai. Aap `derived Total = Price * Qty;` likhte hain — aur jab bhi `Price` ya `Qty` change hoti hai, `Total` **khud-ba-khud** recalculate ho jata hai. Aapko manually update nahi karna padta.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein computed value ke liye `useMemo` use karna padta hai: `const total = useMemo(() => price * qty, [price, qty])` — dependencies array yaad rakhna padta hai, bhoolne par bugs aate hain. Turbex mein sirf `derived Total = Price * Qty;` likho — compiler khud dependencies samajh leta hai aur automatically recalculate karta hai. Aur aap `Total` ko **manually change nahi kar sakte** — yeh hamesha sahi value dikhayega.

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
**Explanation:** `Total` hamesha `Price * Qty` hota hai. Jab `Qty` badhti hai, `Total` automatically recalculate hota hai. Aapne kabhi `Total` ko update nahi kiya — compiler ne kiya.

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
**Explanation:** Agar `Total` 500 se zyada hai to 10% discount, warna 0. `FinalPrice` = `Total - Discount`. Agar `Total` change hota hai, `Discount` aur `FinalPrice` dono automatically update ho jate hain.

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
**Explanation:** `FullName` do states se bani hai. `Initials` bhi dono states ke pehle letter se bani hai. Agar `FirstName` ya `LastName` change hoti hai, dono derived values update ho jati hain.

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
**Explanation:** `FilteredProducts` `SearchTerm` ke hisab se products filter karta hai. Jab user kuch type karta hai, filter automatically apply hota hai. Aapko manually filter function call nahi karna padta.

**"Kab use karein?"**
- Jab koi value doosri values se calculate ho rahi ho (total, average, count)
- Jab filtering ya sorting karni ho (search results, sorted list)
- Jab conditional logic ho (discount, validation, permissions)
- Jab koi value hamesha consistent rakhni ho (manually change na ho sake)

---

### 3.5 `fetch` (Shortcut: `f`) — Async Data Fetching

**"Yeh kya hai?"**
`fetch` Turbex ka built-in API data fetching system hai. Aap ek `fetch` declaration likhte hain aur Turbex **automatically** 5 cheezein handle karta hai: (1) API call karna, (2) loading state, (3) error state, (4) data store karna, (5) pagination. Aapko manually `useEffect`, `useState` (loading ke liye), `useState` (error ke liye), `useState` (data ke liye), `try/catch`, `.then()` — yeh sab **likhne nahi padta**.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein API data lana ek 15-line ka kaam hai: `useEffect` likho, 3 `useState` banao, `fetch()` call karo, `.then()` mein data set karo, `.catch()` mein error set karo, `.finally()` mein loading false karo. Phir JSX mein conditionally render karo — `loading ? <Spinner /> : error ? <Error /> : <Data />`. Turbex mein sirf:
```turbex
fetch users = { url: "https://api.example.com/users", paginate: { page: 1, limit: 6 } }
```
Aur phir `<Loading check={users}>`, `<Error check={users}>`, `<RFV check={users}>` — bas 4 line mein poora API system tayyar. **15 line → 4 line.** Aur pagination bhi automatically handled.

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
        <p>Error aaya!</p>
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
**Explanation:** `users` object mein automatically yeh properties ban jati hain: `users.data` (API response), `users.loading` (true/false), `users.error` (error object). `<Loading>`, `<Error>`, `<RFV>` tags in properties ko use karke conditionally render karte hain.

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
        <p>Posts load ho rahe hain...</p>
      </Loading>
      <Error check={posts}>
        <p>Posts load nahi hue.</p>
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
**Explanation:** `paginate` config se Turbex automatically page 1, limit 6 ka data fetch karta hai. `<Pager>` tag automatically Prev/Next buttons aur page numbers dikhata hai. User click kare to agla page fetch ho jata hai — aapko kuch nahi karna.

**Example 3: Single item fetch (e.g., user detail)**
```turbex
fn UserDetail(props) {
  fetch user = {
    url: `https://jsonplaceholder.typicode.com/users/${props.id}`
  }

  return (
    <div>
      <Loading check={user}><p>Loading...</p></Loading>
      <Error check={user}><p>User nahi mila!</p></Error>
      <RFV check={user}>
        <h1>{user.data.name}</h1>
        <p>Email: {user.data.email}</p>
        <p>Phone: {user.data.phone}</p>
      </RFV>
    </div>
  );
}
```
**Explanation:** Single item fetch bhi same pattern. `user.data` mein ek single object aata hai (array nahi). `props.id` se URL dynamic ban raha hai.

**Example 4: Multiple API calls ek component mein**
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
**Explanation:** Ek component mein jitne API calls chahiye, utne `fetch` likho. Har call ka apna independent `data`, `loading`, `error`, aur `page` hota hai. Sab alag-alag manage hote hain.

**"Kab use karein?"**
- Jab bhi kisi API se data lana ho (GET request)
- Jab pagination chahiye (list of items, posts, products)
- Jab loading aur error states handle karni hon
- Jab multiple API calls ek hi component mein karni hon

---

## SECTION 4: UI PRIMITIVES (Turbex Tags)

### 4.1 `<Loading check={data}>`

**"Yeh kya hai?"**
`<Loading>` ek Turbex tag hai jo **sirf tab render hota hai jab data load ho raha ho**. Aap iske andar spinner, "Loading..." text, ya skeleton UI likh sakte hain. `check` attribute mein woh `fetch` object dete hain jiska loading state dekhna hai.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein loading state ke liye aapko manually `{loading && <Spinner />}` likhna padta hai aur `loading` state ko `useState` se manage karna padta hai. Turbex mein `fetch` se aane wala `loading` automatically `<Loading>` tag use karta hai. Aapko alag se loading state nahi banani padti.

**Syntax:**
```turbex
<Loading check={fetchDataObject}>
  {/* Loading UI yahan */}
</Loading>
```

**Example 1: Simple loading text**
```turbex
fetch users = { url: "https://api.example.com/users" }

<Loading check={users}>
  <p>Users load ho rahe hain...</p>
</Loading>
```
**Explanation:** Jab `users.loading` true hoga, yeh `<p>` dikhega. Jab data aa jayega, yeh block gayab ho jayega.

**Example 2: Spinner ke saath**
```turbex
fetch products = { url: "https://api.example.com/products" }

<Loading check={products}>
  <div class="spinner">⏳ Loading products...</div>
</Loading>
```
**Explanation:** Aap koi bhi UI daal sakte hain — spinner, skeleton, progress bar, kuch bhi. Bas `<Loading>` ke andar.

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
**Explanation:** Skeleton UI — grey boxes jo content load hone tak dikhte hain. Professional apps mein common hai. `<Loading>` ke andar aasani se bana sakte hain.

**Example 4: Multiple loading blocks**
```turbex
fetch users = { url: "https://api.example.com/users" }
fetch orders = { url: "https://api.example.com/orders" }

<Loading check={users}><p>Users loading...</p></Loading>
<Loading check={orders}><p>Orders loading...</p></Loading>
```
**Explanation:** Har `fetch` ka apna `<Loading>` block hota hai. Ek load ho jaye to uski loading khatam, doosri abhi bhi chalti rahegi.

**"Kab use karein?"**
- Jab API data load ho raha ho
- Jab user ko feedback dena ho ke kuch ho raha hai
- Jab aap skeleton UI dikhana chahein
- Jab aap chahein ke data ready hone tak UI block rahe

---

### 4.2 `<Error check={data}>`

**"Yeh kya hai?"**
`<Error>` tag **sirf tab render hota hai jab API call fail ho jaye** — matlab network error, 404, 500, timeout, kuch bhi. Aap iske andar error message, retry button, ya koi bhi UI likh sakte hain.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein aapko `error` state banani padti hai, `try/catch` likhna padta hai, aur phir `{error && <ErrorUI />}` likhna padta hai. Turbex mein `fetch` automatically error state maintain karta hai aur `<Error>` tag usko render karta hai. Aapko manually error handling nahi karni padti.

**Syntax:**
```turbex
<Error check={fetchDataObject}>
  {/* Error UI yahan */}
</Error>
```

**Example 1: Simple error message**
```turbex
fetch users = { url: "https://api.example.com/users" }

<Error check={users}>
  <p>Users load nahi hue. Internet check karein.</p>
</Error>
```
**Explanation:** Agar API call fail hoti hai, yeh message dikhega. Warna yeh block skip ho jayega.

**Example 2: Retry button ke saath**
```turbex
fetch users = { url: "https://api.example.com/users" }

<Error check={users}>
  <div class="error-box">
    <p>Kuch masla ho gaya!</p>
    <button cue={() => /* retry logic */}>
      Dobara Koshish Karein
    </button>
  </div>
</Error>
```
**Explanation:** Error ke saath user ko retry ka option de sakte hain. Button par `cue` se event bind karein.

**Example 3: Different error messages**
```turbex
fetch data = { url: "https://api.example.com/data" }

<Error check={data}>
  <div>
    <h3>Error!</h3>
    <p>Aapka data load nahi ho saka.</p>
    <p>Error details: {data.error?.message}</p>
  </div>
</Error>
```
**Explanation:** `data.error` mein error object hota hai. `data.error.message` se actual error message dikha sakte hain (agar available ho).

**Example 4: Error + Loading ek saath**
```turbex
fetch users = { url: "https://api.example.com/users" }

<Loading check={users}><p>Loading...</p></Loading>
<Error check={users}><p>Error aaya!</p></Error>
<RFV check={users}>
  <p>Data aa gaya: {users.data.length} users</p>
</RFV>
```
**Explanation:** Teenon tags ek saath use karein — yeh recommended pattern hai. Sirf ek time par ek hi render hoga: ya Loading, ya Error, ya RFV.

**"Kab use karein?"**
- Jab API call fail ho sakti ho
- Jab aap user ko error ke baare mein batana chahein
- Jab aap retry ka option dena chahein
- Jab aap graceful error handling karna chahein

---

### 4.3 `<RFV check={data}>` — Render Final View

**"Yeh kya hai?"**
`<RFV>` ka matlab hai **Render Final View**. Yeh tag **sirf tab render hota hai jab data successfully load ho jaye aur koi error na ho**. Yeh aapki **main UI** hai — jo user ko data ke saath dikhani hai.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein aapko manually check karna padta hai: `{!loading && !error && <MainUI />}`. Yeh condition complex ho jati hai jab multiple states hon. Turbex mein `<RFV>` automatically check karta hai ke data ready hai ya nahi. Aapko condition likhne ki zaroorat nahi.

**Syntax:**
```turbex
<RFV check={fetchDataObject}>
  {/* Main UI yahan */}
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
**Explanation:** Jab data aa jayega, yeh UI dikhega. Data load hone tak yeh block hidden rahega.

**Example 2: Loop ke saath**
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
**Explanation:** `loop` attribute ke saath har product ke liye card render ho raha hai. Yeh sab sirf tab dikhega jab data ready ho.

**Example 3: Pagination ke saath**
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
**Explanation:** `<Pager>` ko `<RFV>` ke andar rakhein — tabhi pagination buttons dikhenge jab data ready ho. Warna empty pagination dikh sakti hai.

**Example 4: Complete pattern (teenon tags)**
```turbex
fetch users = {
  url: "https://api.example.com/users",
  paginate: { page: 1, limit: 5 }
}

<Loading check={users}>
  <p>Users load ho rahe hain...</p>
</Loading>

<Error check={users}>
  <p>Users load nahi hue!</p>
</Error>

<RFV check={users}>
  <div loop={users.data as user}>
    <p>{user.name} — {user.email}</p>
  </div>
  <Pager check={users} />
</RFV>
```
**Explanation:** Yeh **recommended pattern** hai. Har API call ke saath yeh teen tags use karein. Loading → Error → RFV — user ko hamesha sahi state dikhegi.

**"Kab use karein?"**
- Jab API data successfully load hone ke baad UI dikhani ho
- Jab aap chahte hain ke data ready hone tak koi UI na dikhe
- Jab pagination ke saath list dikhani ho
- Har `fetch` ke saath — yeh standard pattern hai

---

### 4.4 `<Pager check={data} />`

**"Yeh kya hai?"**
`<Pager>` ek Turbex tag hai jo **automatically pagination controls** (Prev, Next, page numbers) bana deta hai. Aapko manually buttons banane, page state manage karne, aur API calls trigger karne ki zaroorat nahi.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein pagination ek complex kaam hai: current page state, total pages calculate karna, Prev/Next buttons banana, page number buttons banana, har click par API call trigger karna, edge cases handle karna (first page, last page). Turbex mein sirf `<Pager check={data} />` likho — **sab kuch automatic**. Yeh `fetch` ke `paginate` config se total pages nikalta hai aur buttons render karta hai.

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
**Explanation:** `paginate` config se Turbex ko pata hai ke har page par 6 items chahiye. `<Pager>` automatically Prev/Next aur page numbers dikhata hai.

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
**Explanation:** `users.data.length` se current page par kitne users hain, yeh pata chalta hai. `<Pager>` ke saath yeh info dikha sakte hain.

**Example 3: Pagination ke saath loading**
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
**Explanation:** Jab user `<Pager>` par click karega, `products.loading` true ho jayega — `<Loading>` dikhega. Data aa jayega — `<RFV>` update ho jayega. Sab automatic.

**Example 4: Multiple pagers ek component mein**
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
**Explanation:** Har `fetch` ka apna `<Pager>` hota hai. Dono independent hain — ek ka page change doosre ko affect nahi karta.

**"Kab use karein?"**
- Jab paginated list dikhani ho (posts, products, users)
- Jab aap chahte hain ke user pages ke beech navigate kar sake
- Jab API `paginate` config ke saath call ho rahi ho
- `<RFV>` ke andar — tabhi buttons data ke saath dikhenge

---

### 4.5 `loop` (Shortcut: `l`) — Loop over Array

**"Yeh kya hai?"**
`loop` ek Turbex attribute hai jo **array ke har item ke liye HTML render** karta hai. React ke `.map()` jaisa, lekin HTML attribute ki tarah. Aap `<div loop={items as item}>` likhte hain — aur har item ke liye woh div render hota hai.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein aapko `.map()` likhna padta hai: `{items.map(item => <div key={item.id}>{item.name}</div>)}` — parentheses, arrow function, `key` prop — sab yaad rakhna padta hai. Turbex mein sirf: `<div loop={items as item}>{item.name}</div>`. **Aur `key` ki zaroorat bhi nahi** — compiler khud handle karta hai. Yeh HTML readable rehta hai.

**Syntax:**
```turbex
<tagName loop={arrayName as itemName}>
  {/* itemName ke andar ka UI */}
</tagName>
```

**Example 1: Simple list**
```turbex
va fruits = ["Apple", "Banana", "Mango"];

<ul loop={fruits as fruit}>
  <li>{fruit}</li>
</ul>
```
**Explanation:** `fruits` array ke har item ke liye `<li>` render hoga. `{fruit}` mein current item ki value aayegi.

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
**Explanation:** Har user object ke liye ek div render hoga. `{user.name}` aur `{user.age}` se properties access hote hain.

**Example 3: API data ke saath**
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
**Explanation:** API se aane wale array ke liye loop. Har product ke liye card render ho raha hai.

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
**Explanation:** Nested loops — ek loop ke andar doosra loop. Har category ke andar uske items render hote hain. Bilkul aasan.

**"Kab use karein?"**
- Jab array ke har item ke liye HTML render karna ho
- Jab API se aayi list dikhani ho
- Jab table rows, list items, cards banane hon
- Jab nested data structure ho (categories → items)

---

### 4.6 `cue` (Shortcut: `c`) — Event Listener

**"Yeh kya hai?"**
`cue` Turbex ka **smart event binding** system hai. Aap `<button cue={handler}>` likhte hain — aur compiler **khud samajh jata hai** ke button par `onClick` lagana hai. `<input cue={handler}>` likho — compiler khud `onChange` laga dega. Aapko event types yaad rakhne ki zaroorat nahi.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein aapko har element ke liye sahi event type yaad rakhna padta hai: button ke liye `onClick`, input ke liye `onChange`, form ke liye `onSubmit`, select ke liye `onChange`. Bhoolne par event kaam nahi karta. Turbex mein sirf `cue` likho — compiler element dekh kar sahi event laga deta hai. **Aur code readable rehta hai** — `cue` dekh kar samajh aa jata hai ke yahan koi event handler hai.

**Syntax:**
```turbex
<tagName cue={handlerFunction}>...</tagName>
```

**Event mapping (compiler automatically yeh karta hai):**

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
**Explanation:** `<button cue={...}>` — compiler samajh gaya ke yeh click event hai. `onClick` likhne ki zaroorat nahi.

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
      <p>Aapne likha: {Query}</p>
    </div>
  );
}
```
**Explanation:** `<input cue={...}>` — compiler ne `onChange` laga diya. `e.target.value` se input ki current value milti hai.

**Example 3: Form submit**
```turbex
fn LoginForm(props) {
  useState(Email, setEmail, "");
  useState(Password, setPassword, "");

  fn handleSubmit() {
    console.log("Login with:", Email, Password);
    // API call karo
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
**Explanation:** `<form cue={handleSubmit}>` — compiler ne `onSubmit` laga diya. Form submit hone par `handleSubmit` call hoga. Aur `button type="submit"` se form submit trigger hoga.

**Example 4: Multiple events ek component mein**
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
**Explanation:** Har element ka apna `cue` handler. Input par change, button par click, sab automatically bind ho raha hai. Aapko event types yaad rakhne ki zaroorat nahi.

**"Kab use karein?"**
- Jab bhi koi event handle karna ho (click, change, submit)
- Jab button, input, form, select — kisi bhi element par event bind karna ho
- Jab aap event types yaad nahi rakhna chahte
- Har interactive element ke liye — yeh standard tareeqa hai

---

## SECTION 5: ROUTING & GUARDS

### 5.1 `route` (Shortcut: `r`) — Route Registration

**"Yeh kya hai?"**
`<route>` tag URL path ko ek Turbex component se **map** karta hai. Matlab: jab user `/about` par jaye, to `AboutPage` component render ho. Jab `/contact` par jaye, to `ContactPage`. Yeh React Router ka alternative hai — lekin bilkul simple.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein routing ke liye React Router install karna padta hai, `BrowserRouter`, `Routes`, `Route` import karna padta hai, `path` aur `element` props yaad rakhne padte hain. Turbex mein sirf `<route path="/about" view={AboutPage} />` likho — **bas**. Alag library nahi, import nahi.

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
**Explanation:** Teen routes register hue. `<jump>` se navigation. Jab user `/about` par jayega, `AboutPage` render hoga.

**Example 2: Dynamic route (parameter ke saath)**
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
**Explanation:** `:id` aur `:category` dynamic parameters hain. `/users/5` par `UserDetail` render hoga aur `props.id` mein `5` milega. `/products/electronics` par `ProductList` render hoga aur `props.category` mein `electronics`.

**Example 3: Nested routes (layout ke saath)**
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
        <p>© 2024 My App</p>
      </footer>
    </div>
  );
}
```
**Explanation:** Header aur footer sab pages par common hain. `<main>` ke andar sirf route ke hisab se content badalta hai. Yeh standard layout pattern hai.

**Example 4: Protected route ke saath**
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
**Explanation:** `<guard>` ke andar wale routes sirf logged-in users ke liye. Agar `isLoggedIn` false hai, to `/dashboard` ya `/profile` par jane par `/login` par redirect ho jayega.

**"Kab use karein?"**
- Jab multi-page app banana ho
- Jab URL ke hisab se different components dikhane hon
- Jab dynamic URLs chahiye (user detail, product detail)
- Jab layout ke andar pages switch karne hon

---

### 5.2 `<jump to="/path">` — Navigation Link

**"Yeh kya hai?"**
`<jump>` Turbex ka **internal navigation** tag hai. Yeh `<a>` tag jaisa hai lekin **page reload nahi karta** — sirf route change karta hai. Jab user `<jump to="/about">` par click kare, to URL `/about` ho jata hai aur `AboutPage` render ho jata hai — bina page refresh ke.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React Router mein `<Link to="/about">` use karna padta hai aur import karna padta hai. Normal `<a href="/about">` use karo to page reload ho jata hai (SPA ka faida khatam). Turbex mein `<jump>` pehle se available hai — import nahi, aur yeh SPA navigation karta hai. **Aur `<a>` se clear difference hai** — `<a>` external links ke liye, `<jump>` internal routes ke liye.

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
**Explanation:** Teen navigation links. Click karne par route change hoga, page reload nahi hoga.

**Example 2: Dynamic navigation (parameter ke saath)**
```turbex
<RFV check={users}>
  <div loop={users.data as user}>
    <h3>{user.name}</h3>
    <jump to={`/users/${user.id}`}>View Profile</jump>
  </div>
</RFV>
```
**Explanation:** Template literals se dynamic URL ban raha hai. Har user ke liye alag link. Click karne par us user ka detail page khulega.

**Example 3: Styled navigation (class ke saath)**
```turbex
<nav class="main-nav">
  <jump to="/" class="nav-link">Home</jump>
  <jump to="/products" class="nav-link">Products</jump>
  <jump to="/cart" class="nav-link">
    Cart ({CartCount})
  </jump>
</nav>
```
**Explanation:** `<jump>` par class aur attributes laga sakte hain — bilkul `<a>` ki tarah. Styling ke liye CSS classes use karein.

**Example 4: External vs internal links**
```turbex
<div>
  {/* Internal navigation — Turbex route */}
  <jump to="/about">About Page</jump>

  {/* External link — normal <a> use karein */}
  <a href="https://google.com" target="_blank">
    Google
  </a>

  {/* Back button */}
  <jump to="/">← Back to Home</jump>
</div>
```
**Explanation:** Internal navigation ke liye `<jump>`, external links ke liye `<a>`. Back button bhi `<jump to="/">` se ban sakta hai.

**"Kab use karein?"**
- Jab internal pages ke beech navigate karna ho
- Jab navigation menu banana ho
- Jab dynamic links chahiye (user profiles, product pages)
- Jab aap SPA behavior chahte hain (page reload nahi)

---

### 5.3 `<guard>` — Protected Route

**"Yeh kya hai?"**
`<guard>` ek Turbex tag hai jo **content ko protect karta hai**. Agar condition (`if`) true hai, to andar ka content render hoga. Agar false hai, to user ko `protected` mein diye gaye path par **redirect** kar diya jayega. Yeh auth-protected pages ke liye hai — jaise dashboard sirf logged-in users ke liye.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein protected routes ke liye aapko manually check karna padta hai: `if (!isLoggedIn) return <Navigate to="/login" />;` — aur yeh har protected component mein likhna padta hai. Ya phir alag `PrivateRoute` component banana padta hai. Turbex mein sirf `<guard if={isLoggedIn} protected={to="/login"}>` likho — **bas**. Ek jagah protection, sab routes ke liye.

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
**Explanation:** Agar `isLoggedIn` true hai, dashboard dikhega. Agar false hai, user `/login` par redirect ho jayega.

**Example 2: Multiple routes guard ke andar**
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
**Explanation:** Teen routes ek guard ke andar. Agar user logged in nahi hai, teenon par se `/login` par redirect ho jayega. Ek guard, teen routes protected.

**Example 3: Role-based guard (admin only)**
```turbex
fn AdminPanel(props) {
  va currentUser = Global("currentUser");
  derived IsAdmin = currentUser?.role === "admin";

  return (
    <guard if={IsAdmin} protected={to="/"}>
      <h1>Admin Panel</h1>
      <p>Sirf admins ke liye.</p>
    </guard>
  );
}
```
**Explanation:** `derived` se `IsAdmin` calculate ho raha hai. Agar user admin nahi hai, home page par redirect ho jayega.

**Example 4: Condition ke saath guard (e.g., subscription)**
```turbex
fn PremiumContent(props) {
  va subscription = Global("subscription");
  derived HasAccess = subscription?.status === "active";

  return (
    <guard if={HasAccess} protected={to="/pricing"}>
      <h1>Premium Content</h1>
      <p>Yeh sirf premium users ke liye hai.</p>
    </guard>
  );
}
```
**Explanation:** Subscription status check ho raha hai. Agar active nahi hai, pricing page par redirect ho jayega.

**"Kab use karein?"**
- Jab auth-protected pages banane hon (dashboard, profile)
- Jab role-based access control chahiye (admin panel)
- Jab subscription-based content protect karna ho
- Jab kisi bhi condition ke hisab se redirect karna ho

---

### 5.4 `<catch>` — Error Boundary

**"Yeh kya hai?"**
`<catch>` ek Turbex **error boundary** hai. Yeh UI rendering errors ko **pakadta hai** aur **fallback UI** dikhata hai — poori app crash nahi hoti. React mein error boundaries ke liye class component likhna padta hai (`componentDidCatch`), lekin Turbex mein sirf `<catch>` tag use karo.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein error boundary ke liye ek poora class component likhna padta hai:
```javascript
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  componentDidCatch(error) { this.setState({ hasError: true }); }
  render() { return this.state.hasError ? <Fallback /> : this.props.children; }
}
```
Turbex mein sirf:
```turbex
<catch fallback={<p>Something went wrong</p>}>
  <RiskyComponent />
</catch>
```
**10+ line → 3 line.** Aur koi class component nahi.

**Syntax:**
```turbex
<catch fallback={fallbackUI}>
  {/* Risky UI */}
</catch>
```

**Example 1: Simple error boundary**
```turbex
<catch fallback={<p>Kuch galat ho gaya!</p>}>
  <UserProfile userId={UserId} />
</catch>
```
**Explanation:** Agar `UserProfile` render karte waqt koi error aaye, to fallback message dikhega. Baaki app chalti rahegi.

**Example 2: Detailed fallback UI**
```turbex
<catch fallback={
  <div class="error-box">
    <h2>Oops!</h2>
    <p>Yeh section load nahi ho saka.</p>
    <button cue={() => location.reload()}>
      Reload Page
    </button>
  </div>
}>
  <ComplexDashboard />
</catch>
```
**Explanation:** Fallback mein koi bhi UI ho sakta hai — message, retry button, reload button, kuch bhi.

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
**Explanation:** Har section ka apna error boundary. Agar `MainContent` fail ho, sirf woh fallback dikhayega — header aur footer normal rahenge. Better isolation.

**Example 4: Error boundary + API error ka farq**
```turbex
<catch fallback={<p>Component crash ho gaya!</p>}>
  <UserList />
</catch>

// Aur UserList ke andar:
fn UserList(props) {
  fetch users = { url: "https://api.example.com/users" }

  return (
    <div>
      <Error check={users}>
        <p>API error — data nahi mila</p>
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
**Explanation:** `<Error>` API errors ke liye hai (network fail, 404). `<catch>` rendering errors ke liye hai (component crash, null access). Dono alag hain — dono use karein.

**"Kab use karein?"**
- Jab aap chahte hain ke kisi component ka error poori app ko crash na kare
- Jab complex components ke around safety net chahiye
- Jab aap user ko graceful fallback dikhana chahte hain
- Jab multiple sections hain aur ek fail ho to baaki chalte rahein

---

## SECTION 6: LIFECYCLE & STATE PRIMITIVES

### 6.1 `mount()` — Mount Hook

**"Yeh kya hai?"**
`mount()` ek lifecycle hook hai jo **component DOM mein load hote hi** run hota hai. React ke `useEffect(() => {}, [])` jaisa — lekin bilkul simple. Iske andar aap initialization logic likh sakte hain: API se data lana, global state set karna, event listeners lagana, etc.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein `useEffect` ke dependencies array yaad rakhna padta hai — empty array `[]` ka matlab "sirf ek baar chalao". Bhoolne par infinite loops aate hain. Turbex mein `mount()` bilkul clear hai — **sirf ek baar chalta hai** jab component load hota hai. Koi dependencies nahi, koi confusion nahi.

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
**Explanation:** Component load hote hi `console.log` chalega. Sirf ek baar — re-renders par nahi.

**Example 2: Global state set karna**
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
**Explanation:** App load hote hi global state ki initial values set ho rahi hain. Yeh `mount()` ka common use case hai.

**Example 3: Event listener lagana**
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
**Explanation:** `mount()` mein event listener lagaya, `cleanup()` mein remove kiya. Yeh best practice hai — memory leaks se bachne ke liye.

**Example 4: Timer start karna**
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
**Explanation:** `mount()` mein timer start, `cleanup()` mein clear. Har second `Time` update hota hai. Component unmount hone par timer band ho jata hai.

**"Kab use karein?"**
- Jab component load hote hi kuch karna ho
- Jab global state initialize karni ho
- Jab event listeners lagane hon
- Jab timers ya intervals start karne hon

---

### 6.2 `cleanup()` — Cleanup Hook

**"Yeh kya hai?"**
`cleanup()` ek lifecycle hook hai jo **component unmount hone par** (ya route change par) run hota hai. React ke `useEffect` ke return function jaisa. Iske andar aap teardown logic likh sakte hain: timers clear karna, event listeners remove karna, connections close karna, subscriptions cancel karna.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein cleanup logic `useEffect` ke andar return karna padta hai — jo confusing ho sakta hai (return function? dependencies?). Turbex mein `cleanup()` alag hook hai — bilkul clear. `mount()` mein setup, `cleanup()` mein teardown — dono alag, readable.

**Syntax:**
```turbex
cleanup() {
  // Teardown logic
}
```

**Example 1: Timer clear karna**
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
**Explanation:** Timer start `mount()` mein, clear `cleanup()` mein. Component unmount hote hi timer band — memory leak nahi.

**Example 2: Event listener remove karna**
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
**Explanation:** Scroll listener `mount()` mein add, `cleanup()` mein remove. Yeh best practice hai.

**Example 3: WebSocket connection close karna**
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
**Explanation:** WebSocket connection `mount()` mein open, `cleanup()` mein close. Component unmount hone par connection band — server resources free.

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
**Explanation:** Ek `cleanup()` mein multiple teardown actions. Sab kuch clean ho jata hai jab component unmount hota hai.

**"Kab use karein?"**
- Jab aapne `mount()` mein koi resource create kiya ho
- Jab timers, intervals clear karne hon
- Jab event listeners remove karne hon
- Jab connections close karne hon (WebSocket, SSE)
- Jab subscriptions cancel karne hon

---

### 6.3 `watch("key", callback)` — Watch Hook

**"Yeh kya hai?"**
`watch()` ek Turbex hook hai jo **kisi specific state key par changes observe** karta hai aur jab woh key change ho to callback run karta hai. React ke `useEffect` with dependencies jaisa, lekin targeted — aap batate hain konsi state dekhni hai.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein `useEffect` ke dependencies array mein state daalni padti hai, aur agar bhool jayein to stale data ya infinite loop. Turbex mein `watch("Query", (value) => { ... })` — aap clearly batate hain konsi state watch karni hai. Aur callback mein **new value** milti hai — compare karne ki zaroorat nahi.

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
**Explanation:** Jab `Query` change hoti hai, `watch` callback run hota hai. Agar query 2 characters se lambi hai to API call. Har keystroke par API call nahi hoti — sirf valid length par.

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
**Explanation:** Har baar `Count` change hone par console mein log hoga. Debugging ke liye useful.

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
**Explanation:** Jab `Theme` change hoti hai, localStorage mein save hoti hai aur body ka class update hota hai. Side effect handle karne ka clean tareeqa.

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
**Explanation:** Har state ka apna watch. Har change par relevant log. Multiple watches ek component mein — bilkul aasan.

**"Kab use karein?"**
- Jab kisi state ke change par side-effect chalana ho
- Jab search input par debounced API call karni ho
- Jab localStorage/sessionStorage mein save karna ho
- Jab analytics event bhejna ho
- Jab kisi value ke change par kuch log karna ho

---

### 6.4 `grab(selector)` — Element Grab

**"Yeh kya hai?"**
`grab()` ek Turbex function hai jo **DOM element ko quickly select** karta hai — jaise `document.querySelector()`. Aap `grab("#submit-btn")` likhte hain aur button element mil jata hai.

**"Yeh aapki zindagi aasan kaise banata hai?"**
`document.querySelector("#submit-btn")` lamba hai aur baar-baar likhna padta hai. `grab("#submit-btn")` chhota aur readable hai. Aur Turbex ke saath consistent style — sab kuch Turbex keywords se.

**Syntax:**
```turbex
grab("#selector")
grab(".selector")
grab("tagName")
```

**Example 1: Element focus karna**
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
**Explanation:** `mount()` mein `grab` se input element mila aur `.focus()` call kiya. Component load hote hi input focused ho jayega.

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
**Explanation:** Button click par comments section par smooth scroll. `grab` se element mila aur `scrollIntoView` call kiya.

**Example 3: Element ki value read karna**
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
**Explanation:** Form submit par `grab` se inputs ki values read kar rahe hain. (Note: state-based approach bhi hai, lekin `grab` direct DOM access ke liye hai.)

**Example 4: Multiple elements (querySelectorAll jaisa)**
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
**Explanation:** `grab(".card")` se sab cards mile, phir manually style change kiya. (Yeh manual DOM manipulation hai — state-based approach zyada recommended hai, lekin `grab` bhi kaam karta hai.)

**"Kab use karein?"**
- Jab aapko directly DOM element manipulate karna ho
- Jab focus, scroll, ya element ki property access karni ho
- Jab state-based approach se kaam na bane
- Jab third-party DOM libraries ke saath integrate karna ho

---

### 6.5 `Global("key")` (Shortcut: `g`) — Global State Read

**"Yeh kya hai?"**
`Global("key")` ek Turbex function hai jo **globally shared state** read karta hai. Yeh state **sab components mein accessible** hoti hai aur jab bhi change hoti hai, sab components **automatically re-render** hote hain jo usko use kar rahe hain.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein global state ke liye Context API ya Redux ya Zustand chahiye — setup karna padta hai, providers likhne padte hain, hooks import karne padte hain. Turbex mein sirf `Global("theme")` — **bas**. Aur jab state change hoti hai, sab subscribed components khud update ho jate hain.

**Syntax:**
```turbex
va value = Global("key");
```

**Example 1: Theme read karna**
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
**Explanation:** `theme` global state se read ho rahi hai. Jab bhi `theme` change hogi, `Header` re-render hoga aur naya class apply hoga.

**Example 2: Current user read karna**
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
**Explanation:** `currentUser` global state read ho raha hai. Agar user logged in hai to name dikhega, warna "Guest".

**Example 3: Cart count read karna**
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
**Explanation:** Cart count global state se aata hai. Jab cart mein item add hoga, `cartCount` change hoga, navbar automatically update hoga.

**Example 4: Multiple global states ek component mein**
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
**Explanation:** Ek component mein multiple global states. Sab independent hain, sab changes par re-render.

**"Kab use karein?"**
- Jab state sab components mein share karni ho (theme, user, language)
- Jab components ke beech data share karna ho
- Jab login state har jagah chahiye ho
- Jab cart, notifications, settings global hon

---

### 6.6 `Send("key", value)` — Send Local State

**"Yeh kya hai?"**
`Send("key", value)` ek Turbex function hai jo **local state values ko send/update** karta hai. Yeh `useState` ke setter function jaisa hai, lekin key-value pair style mein. Aap `Send("UserName", "Ali")` likhte hain aur state update ho jati hai.

**"Yeh aapki zindagi aasan kaise banata hai?"**
Kuch situations mein state key directly batana useful hota hai — jaise dynamic keys, form fields, ya jab aap multiple states ek saath manage kar rahe hon. `Send` se aap key-value pair se state update kar sakte hain — bilkul simple.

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
**Explanation:** Button click par `Send("UserName", "Ali")` — state update ho gayi. Setter function ki jagah key-value pair.

**Example 2: Form fields update karna**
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
**Explanation:** Dynamic field name se `Send` call ho raha hai. Ek hi function se multiple fields update.

**Example 3: Multiple states update**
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
**Explanation:** Ek click par do states update — `Count` aur `Total`. Dono ke liye alag `Send` call.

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
**Explanation:** Reset button par teenon states ko empty string se update kar diya. `Send` se multiple states ek saath reset.

**"Kab use karein?"**
- Jab dynamic key se state update karni ho
- Jab multiple states ek saath update karni hon
- Jab form fields ko key-value pair se manage karna ho
- Jab reset functionality banani ho

---

### 6.7 `Send:Global("key", value)` — Update Global State

**"Yeh kya hai?"**
`Send:Global("key", value)` ek Turbex function hai jo **global state ko update** karta hai. Aur jab global state update hoti hai, **sab components jo usko use kar rahe hain, automatically re-render** hote hain. Yeh `Global()` ka partner hai — `Global` read karta hai, `Send:Global` write karta hai.

**"Yeh aapki zindagi aasan kaise banata hai?"**
React mein global state update karne ke liye Redux dispatch, Context providers, ya Zustand setters chahiye. Turbex mein sirf `Send:Global("theme", "dark")` — **bas**. Aur sab components automatically update. Koi provider, koi dispatch, koi boilerplate nahi.

**Syntax:**
```turbex
Send:Global("key", value);
```

**Example 1: Theme change karna**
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
**Explanation:** Button click par global theme change ho jati hai. Jo bhi component `Global("theme")` use kar raha hai, woh sab re-render ho jayenge.

**Example 2: User login karna**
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
**Explanation:** Login button par `currentUser` aur `isLoggedIn` dono global states update ho rahi hain. Header, dashboard, sab automatically update ho jayenge.

**Example 3: Cart mein item add karna**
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
**Explanation:** `Add to Cart` button par cart array mein naya product add ho raha hai. Navbar ka cart count automatically update ho jayega.

**Example 4: Language change karna**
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
**Explanation:** Language change karte hi jo bhi text `Global("language")` par based hai, sab update ho jayega.

**Example 5: Logout karna**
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
**Explanation:** Logout button par `currentUser` null aur `isLoggedIn` false ho jata hai. Header automatically login button dikhane lagta hai.

**"Kab use karein?"**
- Jab global state update karni ho (theme, user, cart)
- Jab login/logout handle karna ho
- Jab shared settings change karni hon (language, currency)
- Jab notifications add/remove karni hon
- Jab koi bhi global value change karni ho jo multiple components use karte hon

---

## SECTION 7: HTML TAGS REFERENCE

**"Yeh section kya hai?"**
Turbex extension mein common HTML tags ke **ready-made snippets** hain. Aap tag ka naam likhte hain aur Tab dabate hain — complete tag structure aa jata hai. Har tag ke saath useful attributes pehle se lage hote hain.

**"Yeh aapki zindagi aasan kaise banata hai?"**
HTML tags manually likhne mein time lagta hai — `<button cue={handler}>Click Me</button>` poora likhna padta hai. Snippet se sirf `button` likho aur Tab — complete structure aa jata hai. Aur `cue` already laga hua hota hai — event binding ready.

**Complete Reference Table (website par display karein):**

| Tag | Snippet (Tab dabane par) | Description | Kab use karein |
|-----|--------------------------|-------------|----------------|
| `div` | `<div class="container">$0</div>` | Layout container | Blocks, sections, cards |
| `span` | `<span>Text</span>` | Inline container | Text ke andar text highlight |
| `p` | `<p>Paragraph</p>` | Paragraph | Normal text |
| `h1` | `<h1>Heading 1</h1>` | Top-level heading | Page ka main title |
| `h2` | `<h2>Heading 2</h2>` | Second-level heading | Section titles |
| `button` | `<button cue={handler}>Click Me</button>` | Button (cue auto) | Click actions |
| `input` | `<input type="text" placeholder="Enter value" />` | Input field | Text, email, password inputs |
| `label` | `<label>Label</label>` | Input label | Input ke saath label |
| `form` | `<form cue={onSubmit}>$0</form>` | Form (cue auto) | Form submission |
| `a` | `<a href="#">Link</a>` | Anchor link | External links |
| `img` | `<img src="url" alt="image" />` | Image | Images display |
| `ul` | `<ul><li>Item</li></ul>` | Unordered list | Bullet lists |
| `li` | `<li>Item</li>` | List item | List ke items |
| `section` | `<section>$0</section>` | Content section | Page sections |
| `header` | `<header>$0</header>` | Page header | Top navigation |
| `footer` | `<footer>$0</footer>` | Page footer | Bottom info |

**Example 1: Button with click handler**
```turbex
<button cue={() => console.log("Clicked!")}>
  Click Me
</button>
```
**Explanation:** `button` snippet se `cue` attribute ready milta hai. Bas handler function daal dein.

**Example 2: Form with submit**
```turbex
<form cue={handleSubmit}>
  <label>Email</label>
  <input type="email" placeholder="Enter email" />
  <button type="submit">Submit</button>
</form>
```
**Explanation:** `form` snippet mein `cue` already hai. `label`, `input`, `button` snippets se poora form ban jata hai.

**Example 3: List with items**
```turbex
<ul>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
</ul>
```
**Explanation:** `ul` snippet se list structure, `li` snippet se items. Ya `loop` ke saath dynamic list.

**Example 4: Image with alt**
```turbex
<img src="https://example.com/image.jpg" alt="Product image" />
```
**Explanation:** `img` snippet mein `src` aur `alt` ready hain. Bas URLs daal dein.

**"Kab use karein?"**
- Jab bhi koi HTML tag likhna ho
- Jab time bachana ho (snippet se complete structure)
- Jab attributes yaad nahi (snippet mein ready hain)
- Jab consistent code style chahiye

---

## SECTION 8: CSS PROPERTIES REFERENCE

**"Yeh section kya hai?"**
Turbex extension mein common CSS properties ke **snippets** hain. Aap property ka naam likhte hain aur Tab dabate hain — property aur common values aa jati hain. Dropdown se value select kar sakte hain.

**"Yeh aapki zindagi aasan kaise banata hai?"**
CSS properties aur unki values yaad rakhna mushkil hai — `justify-content` ki values kya hain? `flex-direction` ke options? Snippet se aapko options ka dropdown mil jata hai — select karo aur property complete. **Typo se bachao, yaad rakhne ki zaroorat nahi.**

**Complete Reference Table (website par display karein):**

| Property | Options / Default | Description | Kab use karein |
|----------|-------------------|-------------|----------------|
| `display` | `flex, grid, block, inline-block, none` | Layout flow | Layout system choose karna |
| `flex-direction` | `row, column, row-reverse, column-reverse` | Flex main axis | Flex items ki direction |
| `justify-content` | `center, space-between, flex-start, flex-end, space-around` | Main axis alignment | Horizontal (ya vertical) alignment |
| `align-items` | `center, stretch, flex-start, flex-end, baseline` | Cross axis alignment | Vertical (ya horizontal) alignment |
| `gap` | `12px` | Spacing between items | Grid/flex items ke beech space |
| `padding` | `16px` | Inner spacing | Element ke andar space |
| `margin` | `0` | Outer spacing | Element ke bahar space |
| `width` | `100%` | Element width | Width set karna |
| `height` | `auto` | Element height | Height set karna |
| `background` | `#ffffff` | Background color/image | Background set karna |
| `color` | `#000000` | Text color | Text ka rang |
| `border` | `1px solid #ccc` | Border styling | Border lagana |
| `border-radius` | `8px` | Rounded corners | Corners round karna |
| `font-size` | `16px` | Text size | Text ka size |
| `position` | `relative, absolute, fixed, sticky, static` | Positioning | Element ki position |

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
**Explanation:** `display: flex` se flex container. `flex-direction: row` se items horizontal. `justify-content` aur `align-items` se alignment. `gap` se spacing.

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
**Explanation:** Card ke liye common properties. Snippet se values select karein.

**Example 3: Centered content**
```css
.center {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
```
**Explanation:** Full screen centered content. `display: flex` + both alignments center.

**Example 4: Typography**
```css
.title {
  font-size: 24px;
  color: #333333;
  margin: 0 0 16px 0;
}
```
**Explanation:** Title styling. `font-size`, `color`, `margin` — sab snippets se.

**"Kab use karein?"**
- Jab CSS likh rahe hon
- Jab common properties baar-baar use karni hon
- Jab values yaad nahi rakhni
- Jab consistent CSS style chahiye

---

## SECTION 9: COMPLETE EXAMPLES (Full Working Apps)

**"Yeh section kya hai?"**
Yeh section mein 5 complete working examples hain — bilkul shuru se aakhir tak. Har example ek real use case hai jo aap copy-paste karke chala sakte hain. Har example ke saath explanation bhi hai ke kaise kaam karta hai.

**"Yeh aapki zindagi aasan kaise banata hai?"**
Documentation mein alag-alag keywords seekhna ek baat hai, lekin unko mila kar ek app banana doosri baat. Yeh examples dikhate hain ke sab keywords kaise saath mil kar kaam karte hain. Aap inko base bana kar apne projects shuru kar sakte hain.

---

### Example 1: Counter App (Sabse Simple)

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
- `useState(Count, setCount, 0)` — state banayi, initial value 0
- `derived Double = Count * 2` — computed value, automatically update hoti hai
- `<button cue={...}>` — click handlers bind kiye
- `{Count}` aur `{Double}` — UI mein values display

**Yeh example kya sikhata hai:** `useState`, `derived`, `cue`, aur basic UI. Sabse pehla example jo har developer ko try karna chahiye.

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
        <p>Users load ho rahe hain...</p>
      </Loading>

      <Error check={users}>
        <p>Users load nahi hue. Internet check karein.</p>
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
- `fetch users = { url, paginate }` — API call setup, pagination ke saath
- `<Loading check={users}>` — jab load ho raha ho
- `<Error check={users}>` — jab fail ho
- `<RFV check={users}>` — jab data ready ho
- `loop={users.data as user}` — har user ke liye list item
- `<Pager check={users} />` — pagination buttons
- `<jump to={...}>` — user detail page ka link

**Yeh example kya sikhata hai:** API data fetching ka complete pattern — `fetch` + `Loading` + `Error` + `RFV` + `loop` + `Pager`. Yeh 90% real-world apps mein use hota hai.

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
    // API call karo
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
- `LoginPage` mein form aur login logic
- `handleLogin` mein global state update (`Send:Global`)
- `Dashboard` mein `<guard>` se protection
- Agar logged in nahi, `/login` par redirect
- `Global()` se current user read

**Yeh example kya sikhata hai:** Authentication flow — login form, global state, protected routes. Real apps ka common pattern.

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
- `App` mein `mount()` se initial theme set
- `ThemeToggle` se theme change
- `Global("theme")` se har component theme read karta hai
- Jab theme change, sab components re-render

**Yeh example kya sikhata hai:** Global state management — ek jagah set karo, sab jagah use karo. Theme, language, user — sab aise handle hote hain.

---

### Example 5: Todo App (Complete CRUD)

```turbex
// File: TodoApp.tbx
fn TodoApp(props) {
  useState(Todos, setTodos, [
    { id: 1, text: "Turbex seekho", done: false },
    { id: 2, text: "Project banao", done: false }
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
- `useState` se todos array, new todo text
- `derived` se total aur completed count
- `addTodo` — naya todo add
- `toggleTodo` — done/undone toggle
- `deleteTodo` — todo delete
- `loop` se har todo render
- `cue` se sab events bind

**Yeh example kya sikhata hai:** Complete CRUD app — add, read, update, delete. State management, derived values, event handling, loop — sab ek saath.

---

## SECTION 10: CHEAT SHEET (Quick Reference)

**"Yeh section kya hai?"**
Ek page par poora Turbex — sab keywords, tags, functions, ek nazar mein. Printing ke liye, ya jab kuch bhool jayein to jaldi dekhne ke liye.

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

**Event Mapping (cue automatically):**

| Element | Event |
|---------|-------|
| `<button>` | `onClick` |
| `<input>` | `onChange` |
| `<form>` | `onSubmit` |
| `<select>` | `onChange` |
| `<textarea>` | `onChange` |

**API Pattern (hamesha yeh 3 blocks):**

```turbex
fetch data = { url: "..." }
<Loading check={data}>...</Loading>
<Error check={data}>...</Error>
<RFV check={data}>...</RFV>
```

---

## SECTION 11: FAQ (Frequently Asked Questions)

**Q1: Turbex aur React mein sabse bara farq kya hai?**
A: React mein aapko har cheez import karni padti hai — `useState`, `useEffect`, `useMemo`, React Router, etc. Turbex mein yeh sab **built-in keywords** hain — `useState`, `derived`, `fetch`, `loop`, `cue`, `mount`, `cleanup`. Aur syntax zyada simple hai. Maslan React mein `const [c, setC] = useState(0)` — Turbex mein `useState(C, setC, 0);`. React mein `{items.map(...)}` — Turbex mein `<div loop={items as item}>`.

**Q2: Kya mujhe koi import likhna padta hai?**
A: Nahi. Turbex keywords globally available hain. `va`, `fn`, `useState`, `derived`, `fetch`, `loop`, `cue`, `mount`, `cleanup`, `watch`, `grab`, `Global`, `Send`, `Send:Global` — sab bina import ke use kar sakte hain.

**Q3: `va` aur `let` mein kya farq hai?**
A: `va` compile hokar JavaScript ke `let` mein badal jata hai. Functionally same hai. Bas `va` Turbex ka custom syntax hai jo readability badhata hai — reader ko turant pata chal jata hai ke yeh variable declaration hai.

**Q4: `derived` ko manually change kar sakte hain?**
A: Nahi. `derived` hamesha apni dependencies se calculate hoti hai. Aap `derived Total = Price * Qty` likhte hain — `Total` hamesha `Price * Qty` rahega. Manually change nahi kar sakte. Yeh by design hai — consistency ke liye.

**Q5: `useState` ke setter se value kaise change karein?**
A: Normal function call jaisa: `setCount(Count + 1)` ya `setUserName("Ali")`. Setter function call karte hi state update ho jati hai aur UI re-render hota hai.

**Q6: Global state aur local state mein kya farq hai?**
A: Local state (`useState`) sirf us component mein hoti hai. Global state (`Global`/`Send:Global`) sab components mein accessible hoti hai. Local state change karne ke liye `setState` use karein. Global state change karne ke liye `Send:Global` use karein. Global state change hone par sab subscribed components re-render hote hain.

**Q7: `cue` mein kaunsa event lagega?**
A: Element ke hisab se: `<button>` → `onClick`, `<input>` → `onChange`, `<form>` → `onSubmit`, `<select>` → `onChange`, `<textarea>` → `onChange`. Compiler automatically samajh jata hai — aapko event type yaad rakhne ki zaroorat nahi.

**Q8: `loop` mein `as` ke baad kya likhein?**
A: Jo variable naam aap item ke liye use karna chahte hain. Maslan `loop={users as user}` — andar `{user.name}` use karein. `loop={products as product}` — andar `{product.price}`. `as` ke baad ka naam aapki marzi ka hai.

**Q9: `<jump>` aur `<a>` mein kya farq hai?**
A: `<jump>` internal Turbex routes ke liye hai — page reload nahi hota, SPA navigation hoti hai. `<a>` external links ke liye hai — normal HTML behavior. Internal pages ke liye `<jump>`, external websites ke liye `<a>` use karein.

**Q10: `<guard>` kab use karein?**
A: Jab aap chahte hain ke kuch content sirf certain condition par dikhe — jaise dashboard sirf logged-in users ke liye. `if` condition true hai to content render, false hai to `protected` path par redirect. Auth-protected pages ke liye perfect.

**Q11: `<catch>` error boundary kab use karein?**
A: Jab aap chahte hain ke kisi component ka error poori app ko crash na kare — fallback UI dikha de. Complex components ke around safety net ke liye. API errors ke liye `<Error>` use karein, rendering errors ke liye `<catch>`.

**Q12: `watch` aur `derived` mein kya farq hai?**
A: `derived` ek **value calculate** karta hai (return value hoti hai). `watch` ek **side-effect run** karta hai jab value change ho (return value nahi hoti). Maslan: `derived Total = Price * Qty` — value calculate. `watch("Query", (val) => console.log(val))` — side effect (logging, API call, etc.).

**Q13: `mount` aur `cleanup` kab use karein?**
A: `mount()` — jab component load hote hi kuch karna ho (initialization, event listeners, timers). `cleanup()` — jab component unmount hone par teardown karna ho (timers clear, listeners remove, connections close). Dono saath use karein — memory leaks se bachne ke liye.

**Q14: Kya Turbex production-ready hai?**
A: Turbex ek custom framework hai jo aapke project ke liye hai. Iski capabilities React jaisi hain — state management, routing, API fetching, error handling. Production use ke liye aapke project ki requirements par depend karta hai.

**Q15: Extension ke bina Turbex code chalega?**
A: Haan. Extension sirf development experience improve karta hai (auto-completion, hover info, snippets). Turbex code extension ke bina bhi compile hoga. Lekin extension ke saath development 10x fast hoti hai.

**Q16: Naya component kaise banayein?**
A: `.tbx` file banayein (maslan `MyComponent.tbx`). Usme `fn` likhein aur Tab dabayein — component template aa jayega, file ke naam se component ka naam automatically aa jayega. Andar HTML aur logic likhein. Bas.

**Q17: API call ke saath pagination kaise karein?**
A: `fetch` mein `paginate: { page: 1, limit: 10 }` add karein. Phir `<RFV>` ke andar `<Pager check={data} />` lagayein. Bas — pagination buttons automatically ban jayenge.

**Q18: Multiple API calls ek component mein kaise karein?**
A: Jitne `fetch` declarations chahiye, utne likhein. Har `fetch` ka apna independent `data`, `loading`, `error`, `page` hota hai. Har ek ke saath alag `<Loading>`, `<Error>`, `<RFV>` blocks use karein.

**Q19: Form submit kaise handle karein?**
A: `<form cue={handleSubmit}>` use karein — `cue` automatically `onSubmit` laga dega. Inputs ke liye `cue={(e) => setField(e.target.value)}` — automatically `onChange`. Button `type="submit"` rakhein.

**Q20: Error boundary aur API error mein kya farq hai?**
A: API error (`<Error>`) — jab network call fail ho (404, 500, timeout). Rendering error (`<catch>`) — jab component render karte waqt code crash ho (null access, undefined). Dono alag hain — dono use karein.

---

## 🎨 DESIGN INSTRUCTIONS FOR AI

**Website ka design aisa ho:**

1. **Layout:** Left sidebar (navigation) + main content area + right side "On this page" TOC (optional)
2. **Sidebar:** Collapsible sections — Introduction, Installation, Core Keywords, UI Primitives, Routing, Lifecycle, State, HTML Tags, CSS, Examples, Cheat Sheet, FAQ
3. **Search bar:** Top mein — keyword search karein to relevant section highlight ho
4. **Code blocks:** Syntax highlighted, copy button (top-right), line numbers optional
5. **Theme:** Dark/Light toggle (top-right). Default dark (developer-friendly)
6. **Font:** Code ke liye monospace (Fira Code, JetBrains Mono), text ke liye Inter ya system font
7. **Colors:** Primary accent — purple/blue (Turbex branding). Code blocks — dark background with syntax colors
8. **Mobile responsive:** Sidebar mobile par hamburger menu ban jaye
9. **Examples:** Har code block ke saath "Try it" ya "Copy" button
10. **Navigation:** Previous/Next buttons har page ke bottom par
11. **Breadcrumbs:** Top mein — Home > Core Keywords > useState
12. **Progress indicator:** Sidebar mein — kitna read kar liya

**Har topic page ka structure:**
```
[Topic Title]
[Short description — 1 line]

## Yeh kya hai?
[Paragraph — simple explanation]

## Yeh aapki zindagi aasan kaise banata hai?
[Paragraph — benefit]

## Syntax
[Code block]

## Examples
### Example 1: [Title]
[Code block]
[Explanation]

### Example 2: [Title]
[Code block]
[Explanation]

### Example 3: [Title]
[Code block]
[Explanation]

### Example 4: [Title]
[Code block]
[Explanation]

## Kab use karein?
[Bullet list]

[Previous] [Next]
```

**SEO ke liye:**
- Har page ka title: "Turbex [Topic] — Complete Guide"
- Meta description: "Learn Turbex [topic] with examples, syntax, and use cases"
- URL: `/docs/core/useState`, `/docs/ui/loading`, etc.

**Interactive features (optional but recommended):**
- Code playground — user code likh kar output dekh sake
- "Copy as snippet" — code block copy button
- "Run example" — pre-built examples chalake dekhein

---

## 📌 FINAL NOTES FOR AI

1. **Yeh poora content hai** — jo bhi upar likha hai, woh sab website par hona chahiye. Kuch bhi skip na karein.
2. **Roman Urdu + English mix** — explanations Roman Urdu mein, code English mein. Bilkul jaise upar likha hai.
3. **Har topic mein 3-4 examples** — jo upar diye hain, woh sab website par showcase karein.
4. **"Yeh aapki zindagi aasan kaise banata hai?"** — yeh section har topic mein zaroori hai. Yeh Turbex ki value proposition hai.
5. **Copy button** — har code block par.
6. **Search** — keyword search se relevant section par jump.
7. **Mobile-friendly** — sab kuch responsive ho.
8. **Clean, modern design** — React docs / Tailwind docs jaisi feel.
9. **No fluff** — har cheez ka purpose ho. Filler content na ho.
10. **Beginner-friendly** — bilkul zero se samjhao. Developer ko pehle se React aata ho ya nahi — dono ke liye accessible.

**Yeh prompt complete hai. Isko use karke website banayein.** 🚀

---

## 📌 PROMPT END

---

Bhai, yeh **complete prompt** hai. Isko copy karke kisi bhi AI (ChatGPT, Claude, Gemini) ko de do — woh samajh jayega ke kya banana hai aur kaise banana hai. Har cheez is text mein hai:

- ✅ Har topic ka explanation (kya hai + kya faida hai)
- ✅ Har topic ke 3-4 working examples
- ✅ Har topic ka syntax
- ✅ Har topic ke use cases
- ✅ Complete code examples (working apps)
- ✅ FAQ section
- ✅ Design instructions
- ✅ Website structure

Koi cheez missing nahi hai. Agar aap chahein to main isko **English mein** bhi convert kar sakta hun, ya **JSON format** mein de sakta hun (jo kuch AI tools ke liye aur easy hota hai). Batao! 🎯