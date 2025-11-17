import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { Patient } from '@/lib/db/models';
import { createPatientSchema, paginationSchema } from '@/lib/utils/validation';
import { handleApiError } from '@/lib/utils/helpers';
import { z } from 'zod';
import { Op } from 'sequelize';

// GET /api/patients - Get all patients for the current user
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json(
        {
          success: false,
          message: 'Unauthorized',
        },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;
    const searchParams = request.nextUrl.searchParams;

    // Parse and validate pagination params
    const params = paginationSchema.parse({
      page: searchParams.get('page'),
      limit: searchParams.get('limit'),
      search: searchParams.get('search'),
      sort_by: searchParams.get('sort_by') || 'created_at',
      sort_order: searchParams.get('sort_order') || 'desc',
    });

    const offset = (params.page - 1) * params.limit;

    // Build where clause
    const whereClause: any = {
      user_id: userId,
      is_active: true,
    };

    if (params.search) {
      whereClause[Op.or] = [
        { name: { [Op.iLike]: `%${params.search}%` } },
        { medical_id: { [Op.iLike]: `%${params.search}%` } },
        { email: { [Op.iLike]: `%${params.search}%` } },
      ];
    }

    // Query patients
    const { count, rows } = await Patient.findAndCountAll({
      where: whereClause,
      limit: params.limit,
      offset,
      order: [[params.sort_by, params.sort_order.toUpperCase()]],
    });

    return NextResponse.json({
      success: true,
      data: {
        patients: rows,
        pagination: {
          page: params.page,
          limit: params.limit,
          total: count,
          totalPages: Math.ceil(count / params.limit),
        },
      },
    });
  } catch (error) {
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

// POST /api/patients - Create a new patient
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json(
        {
          success: false,
          message: 'Unauthorized',
        },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;
    const body = await request.json();

    // Validate request body
    const validatedData = createPatientSchema.parse(body);

    // Check if medical_id already exists
    const existingPatient = await Patient.findOne({
      where: { medical_id: validatedData.medical_id },
    });

    if (existingPatient) {
      return NextResponse.json(
        {
          success: false,
          message: 'Patient with this medical ID already exists',
        },
        { status: 409 }
      );
    }

    // Create patient
    const patient = await Patient.create({
      ...validatedData,
      user_id: userId,
    });

    return NextResponse.json(
      {
        success: true,
        data: patient,
        message: 'Patient created successfully',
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
