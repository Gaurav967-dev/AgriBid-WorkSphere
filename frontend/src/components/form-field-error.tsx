type FormFieldErrorProps = { message?: string; id?: string };

export function FormFieldError({ message, id }: FormFieldErrorProps) {
    if (!message) return null;
    return <p id={id} role="alert" className="mt-1.5 text-[11px] font-medium leading-4 text-rose-600 dark:text-rose-400">{message}</p>;
}
