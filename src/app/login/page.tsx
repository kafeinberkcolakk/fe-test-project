"use client"
import React from 'react';
import { useForm } from 'react-hook-form';
import { FormInput } from '@/components/FormInput/FormInput';
import { Button } from '@/components/Button/Button';
import Link from 'next/link';

type LoginForm = { email: string; password: string };

const LoginPage: React.FC = () => {
    const { control, handleSubmit, formState } = useForm<LoginForm>({
        defaultValues: { email: '', password: '' },
    });

    const onSubmit = async (data: LoginForm) => {
        alert("BERK")
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto mt-16 p-4">
            <FormInput
                label="Email"
                name="email"
                control={control}
                rules={{
                    required: 'Email is required',
                    pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Invalid email address'
                    }
                }}
                defaultValue=""
            />
            <FormInput
                label="Password"
                name="password"
                control={control}
                rules={{
                    required: 'Password is required',
                    minLength: {
                        value: 6,
                        message: 'Minimum 6 characters required'
                    },
                    pattern: {
                        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/,
                        message: 'Must include uppercase, lowercase, number & special char'
                    }
                }}
                type="password"
                defaultValue=""
            />
            <Button type="submit" disabled={formState.isSubmitting}>
                Login
            </Button>
            <p className="mt-4 text-sm text-center">
                Don’t have an account?{' '}
                <Link href="/signup">
                    Sign up
                </Link>
            </p>
        </form>
    );
};

export default LoginPage;
