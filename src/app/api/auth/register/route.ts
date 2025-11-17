import { NextRequest, NextResponse } from 'next/server';
import { User } from '@/lib/db/models';
import { registerSchema } from '@/lib/utils/validation';
import { handleApiError } from '@/lib/utils/helpers';
import { z } from 'zod';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body
    const validatedData = registerSchema.parse(body);

    // Check if user already exists
    const existingUser = await User.findOne({
      where: { email: validatedData.email },
    });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: 'User with this email already exists',
        },
        { status: 409 }
      );
    }

    // Check if license number already exists (if provided)
    if (validatedData.license_no) {
      const existingLicense = await User.findOne({
        where: { license_no: validatedData.license_no },
      });

      if (existingLicense) {
        return NextResponse.json(
          {
            success: false,
            message: 'User with this license number already exists',
          },
          { status: 409 }
        );
      }
    }

    // Create user
    const user = await User.create({
      email: validatedData.email,
      password: validatedData.password,
      name: validatedData.name,
      role: validatedData.role || 'doctor',
      speciality: validatedData.speciality,
      license_no: validatedData.license_no,
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
        message: 'Registration successful',
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation error',
          errors: error.errors.reduce((acc: any, err) => {
            const field = err.path.join('.');
            if (!acc[field]) acc[field] = [];
            acc[field].push(err.message);
            return acc;
          }, {}),
        },
        { status: 400 }
      );
    }

    const { statusCode, message } = handleApiError(error);
    return NextResponse.json(
      {
        success: false,
        message,
      },
      { status: statusCode }
    );
  }
}
