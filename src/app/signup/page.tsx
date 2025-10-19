'use client';
import { SignUpForm } from '@/components/auth/signup-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Logo } from '@/components/visuals/logo';
import Link from 'next/link';

export default function SignUpPage() {
    const { user, isUserLoading } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (!isUserLoading && user && !user.isAnonymous) {
            router.push('/');
        }
    }, [user, isUserLoading, router]);

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <Link href="/" className="flex justify-center items-center gap-3 mb-4">
                        <Logo className="w-8 h-8" />
                        <h1 className="text-2xl font-bold">Music AI</h1>
                    </Link>
                    <CardTitle>Sign up for Music AI</CardTitle>
                    <CardDescription>
                        Already have an account?{' '}
                        <Link href="/login" className="text-primary hover:underline">
                            Log in
                        </Link>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <SignUpForm />
                </CardContent>
            </Card>
        </div>
    );
}
