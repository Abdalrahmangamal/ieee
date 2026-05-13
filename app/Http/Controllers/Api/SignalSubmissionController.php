<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreSignalSubmissionRequest;
use App\Models\SignalSubmission;
use App\Services\IveeLeadRoutingService;
use App\Services\IveeSignalScoringService;
use App\Services\WhatsAppLinkService;
use Illuminate\Http\JsonResponse;

class SignalSubmissionController extends Controller
{
    public function __construct(
        private readonly IveeSignalScoringService $scoringService,
        private readonly IveeLeadRoutingService $routingService,
        private readonly WhatsAppLinkService $whatsAppLinkService,
    ) {
    }

    public function options(): JsonResponse
    {
        $paths = (array) config('ivee.paths', []);
        $userTypeToPath = [];

        foreach ($paths as $pathKey => $pathConfig) {
            foreach (($pathConfig['matches'] ?? []) as $userType) {
                $userTypeToPath[$userType] = $pathKey;
            }
        }

        return response()->json([
            'success' => true,
            'data' => [
                'identity_options' => config('ivee.identity_options', []),
                'goal_options' => config('ivee.goal_options', []),
                'paths' => $paths,
                'user_type_to_path' => $userTypeToPath,
            ],
        ]);
    }

    public function store(StoreSignalSubmissionRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $validated['path'] = $validated['path'] ?? $this->resolvePathForUserType($validated['user_type']);

        $scoreData = $this->scoringService->score($validated);
        $route = $this->routingService->determine($validated['user_type'], $scoreData['score']);
        $whatsappUrl = $this->whatsAppLinkService->make(
            $validated['full_name'],
            $validated['user_type'],
            $scoreData['score'],
            $scoreData['rank'],
            $route['recommended_action'],
        );

        $submission = SignalSubmission::create([
            'full_name' => $validated['full_name'],
            'email' => $validated['email'],
            'whatsapp' => $validated['whatsapp'],
            'country' => $validated['country'],
            'user_type' => $validated['user_type'],
            'goal' => $validated['goal'],
            'path' => $validated['path'],
            'answers' => $validated['answers'],
            'score' => $scoreData['score'],
            'rank' => $scoreData['rank'],
            'recommended_action' => $route['recommended_action'],
            'lead_tag' => $route['lead_tag'],
            'cta_type' => $route['cta_type'],
            'cta_url' => $route['cta_type'] === 'whatsapp' ? $whatsappUrl : $route['cta_url'],
            'whatsapp_url' => $whatsappUrl,
            'urgency' => $validated['answers']['urgency'] ?? $validated['answers']['seriousness'] ?? null,
            'budget_range' => $validated['answers']['budget_range'] ?? $validated['answers']['expected_salary'] ?? null,
            'source_page' => $validated['source_page'] ?? null,
            'notes' => $validated['notes'] ?? null,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Signal assessment submitted successfully.',
            'data' => [
                'id' => $submission->id,
                'score' => $submission->score,
                'rank' => $submission->rank,
                'user_type' => $submission->user_type,
                'lead_tag' => $submission->lead_tag,
                'recommended_action' => $submission->recommended_action,
                'cta_type' => $submission->cta_type,
                'cta_url' => $submission->cta_url,
                'whatsapp_url' => $submission->whatsapp_url,
                'dimensions' => $scoreData['dimensions'],
                'path' => $submission->path,
            ],
        ]);
    }

    public function index(): JsonResponse
    {
        // TODO: protect this admin-facing endpoint with authentication/authorization.
        $submissions = SignalSubmission::query()
            ->latest()
            ->get([
                'id',
                'full_name',
                'email',
                'whatsapp',
                'country',
                'user_type',
                'goal',
                'score',
                'rank',
                'lead_tag',
                'recommended_action',
                'cta_type',
                'created_at',
            ]);

        return response()->json([
            'success' => true,
            'data' => $submissions,
        ]);
    }

    private function resolvePathForUserType(string $userType): ?string
    {
        foreach ((array) config('ivee.paths', []) as $pathKey => $pathConfig) {
            if (in_array($userType, $pathConfig['matches'] ?? [], true)) {
                return $pathKey;
            }
        }

        return null;
    }
}
