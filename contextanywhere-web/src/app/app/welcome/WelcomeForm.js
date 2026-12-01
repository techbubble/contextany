"use client";

import { useActionState } from "react";
import { welcomeAction } from "../actions";

export default function WelcomeForm({ next }) {
  const [state, formAction, pending] = useActionState(welcomeAction, {});
  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <h1 className="h3 mb-2">Set up your profile</h1>
        <p className="text-secondary">
          Your profile holds an About me context that every persona shares. Personas hold role-specific
          context, and each persona holds named contexts for specific tasks.
        </p>
        {state.error && <div className="alert alert-danger">{state.error}</div>}
        <form action={formAction}>
          <input type="hidden" name="next" value={next} />
          <div className="mb-3">
            <label className="form-label" htmlFor="handle">Handle</label>
            <div className="input-group">
              <span className="input-group-text">@</span>
              <input className="form-control" id="handle" name="handle" required minLength={3} maxLength={30} pattern="[a-z0-9-]+" autoFocus />
            </div>
            <div className="form-text">Shown on contexts you publish. Lowercase letters, numbers, hyphens.</div>
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="display_name">Display name</label>
            <input className="form-control" id="display_name" name="display_name" maxLength={80} />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="persona">First persona</label>
            <input className="form-control" id="persona" name="persona" defaultValue="Work" maxLength={80} />
            <div className="form-text">For example Work, Side project, Student, Parent. You can add more later.</div>
          </div>
          <button className="btn btn-primary w-100" type="submit" disabled={pending}>
            {pending ? "Saving..." : "Continue"}
          </button>
        </form>
      </div>
    </div>
  );
}
