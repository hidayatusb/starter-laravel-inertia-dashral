import { Link } from '@inertiajs/react';
import { Button } from '@dashral/ui/components/button';

export default function Welcome() {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6">
            <h1 className="text-2xl font-semibold tracking-tight">
                Semesta Inertia
            </h1>
            <p className="text-sm text-muted-foreground">
                Dashral dashboard shell is available at /dashboard.
            </p>
            <Button asChild>
                <Link href="/dashboard">Open dashboard</Link>
            </Button>
        </div>
    );
}
