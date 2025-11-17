import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { Patient, MedicalRecord, Recording } from '@/lib/db/models';
import { updatePatientSchema } from '@/lib/utils/validation';
import { handleApiError } from '@/lib/utils/helpers';
import { z } from 'zod';

// GET /api/patients/[id] - Get a specific patient
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
    const patientId = parseInt(params.id);

    if (isNaN(patientId)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid patient ID',
        },
        { status: 400 }
      );
    }

    const patient = await Patient.findOne({
      where: {
        id: patientId,
        user_id: userId,
      },
      include: [
        {
          model: MedicalRecord,
          as: 'medical_records',
          limit: 5,
          order: [['visit_date', 'DESC']],
        },
        {
          model: Recording,
          as: 'recordings',
          limit: 5,
          order: [['created_at', 'DESC']],
        },
      ],
    });

    if (!patient) {
      return NextResponse.json(
        {
          success: false,
          message: 'Patient not found',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: patient,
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

// PUT /api/patients/[id] - Update a patient
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
    const patientId = parseInt(params.id);

    if (isNaN(patientId)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid patient ID',
        },
        { status: 400 }
      );
    }

    const body = await request.json();
    const validatedData = updatePatientSchema.parse(body);

    const patient = await Patient.findOne({
      where: {
        id: patientId,
        user_id: userId,
      },
    });

    if (!patient) {
      return NextResponse.json(
        {
          success: false,
          message: 'Patient not found',
        },
        { status: 404 }
      );
    }

    // Check if medical_id is being changed and if it already exists
    if (validatedData.medical_id && validatedData.medical_id !== patient.medical_id) {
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
    }

    await patient.update(validatedData);

    return NextResponse.json({
      success: true,
      data: patient,
      message: 'Patient updated successfully',
    });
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

// DELETE /api/patients/[id] - Delete a patient
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
    const patientId = parseInt(params.id);

    if (isNaN(patientId)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid patient ID',
        },
        { status: 400 }
      );
    }

    const patient = await Patient.findOne({
      where: {
        id: patientId,
        user_id: userId,
      },
    });

    if (!patient) {
      return NextResponse.json(
        {
          success: false,
          message: 'Patient not found',
        },
        { status: 404 }
      );
    }

    // Soft delete by setting is_active to false
    await patient.update({ is_active: false });

    return NextResponse.json({
      success: true,
      message: 'Patient deleted successfully',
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
