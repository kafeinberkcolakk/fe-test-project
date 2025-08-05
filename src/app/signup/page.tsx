"use client"
import React from 'react';
import { useForm } from 'react-hook-form';
import { FormInput } from '@/components/FormInput/FormInput';
import { Button } from '@/components/Button/Button';
import Link from 'next/link';

type SignUpForm = {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
};

const SignUpPage: React.FC = () => {
    const { control, handleSubmit, getValues, formState } = useForm<SignUpForm>({
        defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
    });

    const onSubmit = async (data: SignUpForm) => {
        if (data.password !== data.confirmPassword) return;
        // API call: POST /api/auth/signup
        // yönlendirme vs.
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto mt-16 p-4">
            <FormInput
                label="Name"
                name="name"
                control={control}
                rules={{
                    required: 'Name is required',
                    minLength: { value: 2, message: 'Minimum 2 characters' },
                    maxLength: { value: 50, message: 'Maximum 50 characters' },
                    pattern: { value: /^[A-Za-z\s]+$/, message: 'Only letters and spaces allowed' }
                }}
                defaultValue=""
            />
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
            <FormInput
                label="Confirm Password"
                name="confirmPassword"
                control={control}
                rules={{
                    validate: (v) => v === getValues('password') || 'Passwords must match',
                }}
                type="password"
                defaultValue=""
            />
            <Button type="submit" disabled={formState.isSubmitting}>
                Sign Up
            </Button>
            <p className="mt-4 text-sm text-center">
                Already have an account?{' '}
                <Link href="/login">
                    Login
                </Link>
            </p>
        </form>
    );
};

export default SignUpPage;
