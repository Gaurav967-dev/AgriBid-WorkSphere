"use client";

import type { LucideIcon } from "lucide-react";
import { AlertTriangle } from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type ActionConfirmDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => void;
    icon?: LucideIcon;
    tone?: "danger" | "primary" | "success";
    pending?: boolean;
};

const TONE_STYLES = {
    danger: {
        icon: "bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400",
        button: "bg-rose-600 text-white hover:bg-rose-700",
    },
    primary: {
        icon: "bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300",
        button: "bg-violet-700 text-white hover:bg-violet-800",
    },
    success: {
        icon: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
        button: "bg-emerald-600 text-white hover:bg-emerald-700",
    },
} as const;

export function ActionConfirmDialog({
    open,
    onOpenChange,
    title,
    description,
    confirmLabel,
    onConfirm,
    icon: Icon = AlertTriangle,
    tone = "danger",
    pending = false,
}: ActionConfirmDialogProps) {
    const styles = TONE_STYLES[tone];

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseButton={false}
                overlayClassName="bg-slate-950/50 supports-backdrop-filter:backdrop-blur-[1px]"
                className="max-w-md rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            >
                <div className="p-5 sm:p-6">
                    <div className={`flex size-10 items-center justify-center rounded-xl ${styles.icon}`}>
                        <Icon className="size-5" aria-hidden="true" />
                    </div>

                    <DialogTitle className="mt-4 text-lg font-bold leading-6 text-slate-900 dark:text-white">
                        {title}
                    </DialogTitle>

                    <DialogDescription className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                        {description}
                    </DialogDescription>

                    <div className="mt-5 flex flex-col-reverse justify-end gap-2 sm:flex-row">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={pending}
                            className="h-10 border-slate-200 px-4 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="button"
                            onClick={onConfirm}
                            disabled={pending}
                            className={`h-10 px-4 text-xs font-semibold disabled:cursor-not-allowed ${styles.button}`}
                        >
                            {pending ? "Please wait..." : confirmLabel}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
