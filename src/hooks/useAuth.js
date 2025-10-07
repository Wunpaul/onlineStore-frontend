import { useState, useEffect } from "react";
import jwtDecode from "jwt-decode";

/**

* Simple hook for auth state tied to localStorage.
* * login(token, customer) stores token + customer
* * logout() clears storage
* * token is kept in state for re-rendering
*
* Note: In larger apps use React Context or Redux.
  */

function isTokenExpired(token) {
try {
const { exp } = jwtDecode(token);
return Date.now() >= exp * 1000;
} catch {
return true; // invalid token => treat as expired
}
}

export default function useAuth() {
const [token, setToken] = useState(() => localStorage.getItem("token"));
const [customer, setCustomer] = useState(() => {
const raw = localStorage.getItem("customer");
return raw ? JSON.parse(raw) : null;
});

useEffect(() => {
// If token exists but expired, logout
if (token && isTokenExpired(token)) {
logout();
}

```
// listen to storage changes (other tabs)
const onStorage = (e) => {
  if (e.key === "token") setToken(localStorage.getItem("token"));
  if (e.key === "customer") {
    const raw = localStorage.getItem("customer");
    setCustomer(raw ? JSON.parse(raw) : null);
  }
};
window.addEventListener("storage", onStorage);
return () => window.removeEventListener("storage", onStorage);
```

}, [token]);

const login = (newToken, newCustomer) => {
localStorage.setItem("token", newToken);
localStorage.setItem("customer", JSON.stringify(newCustomer || {}));
setToken(newToken);
setCustomer(newCustomer || null);
};

const logout = () => {
localStorage.removeItem("token");
localStorage.removeItem("customer");
setToken(null);
setCustomer(null);
window.location.href = "/login";
};

return { token, customer, login, logout };
}
