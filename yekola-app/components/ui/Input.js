import { forwardRef } from "react";
import { cn } from "@/lib/cn";

// Champ de saisie "pilule" de la maquette (Pseudo / Email / Mot de passe).
// Le label est masqué visuellement par défaut (le placeholder joue ce rôle
// à l'écran) mais reste lu par les lecteurs d'écran.
const Input = forwardRef(function Input(
  { label, name, id, error, showLabel = false, className, ...props },
  ref
) {
  const inputId = id ?? name;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className={cn(
            "mb-1 block pl-5 font-display text-lg text-yekola-ink",
            !showLabel && "sr-only"
          )}
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        name={name}
        placeholder={props.placeholder ?? label}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className={cn(
          "w-full rounded-full border-[3px] bg-transparent px-6 py-3",
          "font-body text-lg text-neutral-900 placeholder:text-neutral-400",
          "focus:outline-none focus:ring-4 focus:ring-yekola-yellow/50",
          error ? "border-yekola-red" : "border-black",
          className
        )}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1 pl-6 text-sm text-yekola-red">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
