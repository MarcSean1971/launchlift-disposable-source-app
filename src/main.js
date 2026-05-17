import "./style.css";

const app = document.querySelector("#app");

app.innerHTML = `
  <section class="shell">
    <p class="eyebrow">Customer-style web app</p>
    <h1>Launch planner for mobile founders</h1>
    <p>
      This disposable app is intentionally small. LaunchLift uses it to verify that
      GitHub installation, repository selection, Android branch creation, APK/AAB
      generation, and signed downloads work outside the LaunchLift repository.
    </p>
    <div class="actions">
      <button type="button">Start launch scan</button>
      <button type="button" class="secondary">View readiness</button>
    </div>
    <div class="grid">
      <article>
        <strong>Login</strong>
        <span>Account-ready flow</span>
      </article>
      <article>
        <strong>Notifications</strong>
        <span>Android push candidate</span>
      </article>
      <article>
        <strong>Payments</strong>
        <span>Billing readiness signal</span>
      </article>
    </div>
  </section>
`;
