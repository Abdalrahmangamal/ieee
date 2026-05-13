<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreHiringApplicationRequest;
use App\Models\HiringApplication;
use Illuminate\Http\JsonResponse;

class HiringApplicationController extends Controller
{
    public function store(StoreHiringApplicationRequest $request): JsonResponse
    {
        $application = HiringApplication::create([
            ...$request->validated(),
            'status' => 'new',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Hiring application submitted successfully.',
            'data' => $application,
        ]);
    }

    public function index(): JsonResponse
    {
        // TODO: protect this admin-facing endpoint with authentication/authorization.
        $applications = HiringApplication::query()
            ->latest()
            ->get([
                'id',
                'full_name',
                'email',
                'whatsapp',
                'country',
                'role_applied',
                'experience_level',
                'availability',
                'expected_salary',
                'status',
                'created_at',
            ]);

        return response()->json([
            'success' => true,
            'data' => $applications,
        ]);
    }
}
