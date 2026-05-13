<?php

namespace App\Services;

class IveeSignalScoringService
{
    public function score(array $payload): array
    {
        $userType = (string) ($payload['user_type'] ?? '');
        $goal = (string) ($payload['goal'] ?? '');
        $answers = (array) ($payload['answers'] ?? []);

        $dimensions = [
            'clarity' => $this->scoreClarity($userType, $goal, $answers),
            'urgency' => $this->scoreUrgency($userType, $answers),
            'budget_fit' => $this->scoreBudgetFit($userType, $answers),
            'execution_readiness' => $this->scoreExecutionReadiness($userType, $answers),
            'ivee_match_potential' => $this->scoreMatchPotential($userType, $goal, $answers),
            'collaboration_potential' => $this->scoreCollaborationPotential($userType, $answers),
        ];

        $score = (int) round(
            ($dimensions['clarity'] * 0.20) +
            ($dimensions['urgency'] * 0.15) +
            ($dimensions['budget_fit'] * 0.15) +
            ($dimensions['execution_readiness'] * 0.20) +
            ($dimensions['ivee_match_potential'] * 0.20) +
            ($dimensions['collaboration_potential'] * 0.10)
        );

        $score = max(0, min(100, $score));

        return [
            'score' => $score,
            'rank' => $this->rankFor($score),
            'dimensions' => $dimensions,
        ];
    }

    private function scoreClarity(string $userType, string $goal, array $answers): int
    {
        $base = match ($goal) {
            'Hire talent', 'Find work', 'Find freelancers', 'Join as recruiter', 'Collaborate as agency', 'Build startup systems', 'Outsource HR' => 68,
            'Get guidance' => 56,
            default => 42,
        };

        $answered = count(array_filter($answers, fn (mixed $value): bool => $this->hasValue($value)));
        $base += min(18, $answered * 3);

        if ($this->valueContains($answers['need_right_now'] ?? null, 'confused')) {
            $base -= 15;
        }

        if ($this->valueContains($answers['biggest_problem'] ?? null, 'No clarity')) {
            $base -= 14;
        }

        if ($this->hasValue($answers['role_needed'] ?? null) || $this->hasValue($answers['role_applied'] ?? null)) {
            $base += 10;
        }

        if ($this->hasValue($answers['service_preference'] ?? null)) {
            $base += 6;
        }

        if ($userType === 'Just Exploring') {
            $base -= 18;
        }

        return $this->clamp($base);
    }

    private function scoreUrgency(string $userType, array $answers): int
    {
        $urgency = $answers['urgency'] ?? $answers['seriousness'] ?? $answers['availability'] ?? null;

        $score = match ($urgency) {
            'Today / ASAP', 'Need urgent support' => 96,
            'This week', 'Starting this month', 'Full-time' => 82,
            'This month', 'Already building', 'Freelance', 'Remote only' => 68,
            'Part-time', 'Daily gigs' => 58,
            'Just planning', 'Exploring' => 34,
            default => 52,
        };

        if ($userType === 'Just Exploring') {
            $score = 28;
        }

        return $this->clamp($score);
    }

    private function scoreBudgetFit(string $userType, array $answers): int
    {
        $budget = $answers['budget_range'] ?? $answers['expected_salary'] ?? $answers['monthly_hiring_volume'] ?? null;

        $score = match ($budget) {
            'Under 5,000 EGP' => 32,
            '5,000-10,000 EGP', '5,000-15,000 EGP', '1-10' => 56,
            '10,000-20,000 EGP', '15,000-50,000 EGP', '10-50' => 78,
            '20,000+ EGP', '50,000+ EGP', '50-100', '100+' => 92,
            'Not sure' => 48,
            default => in_array($userType, ['Recruiter', 'Recruitment Agency'], true) ? 72 : 55,
        };

        return $this->clamp($score);
    }

    private function scoreExecutionReadiness(string $userType, array $answers): int
    {
        $score = 56;

        if ($userType === 'Startup Founder') {
            $score = match ($answers['startup_stage'] ?? null) {
                'Idea only' => 34,
                'MVP' => 56,
                'First customers' => 72,
                'Growing' => 84,
                'Scaling' => 94,
                default => 48,
            };

            $score += match ($answers['seriousness'] ?? null) {
                'Exploring' => -12,
                'Starting this month' => 8,
                'Already building' => 12,
                'Need urgent support' => 16,
                default => 0,
            };

            return $this->clamp($score);
        }

        if (in_array($userType, ['Founder / Business Owner', 'Company / HR Manager'], true)) {
            $score = match ($answers['team_size'] ?? null) {
                '1' => 58,
                '2-5' => 72,
                '5-10' => 82,
                '10+' => 90,
                default => 60,
            };

            if ($this->valueContains($answers['urgency'] ?? null, 'Today')) {
                $score += 10;
            }

            return $this->clamp($score);
        }

        if (in_array($userType, ['Job Seeker / Talent', 'Freelancer'], true)) {
            $score = match ($answers['experience_level'] ?? null) {
                'No experience' => 38,
                'Entry' => 56,
                'Mid' => 76,
                'Senior' => 90,
                default => 50,
            };

            $score += match ($answers['voice_sample_ready'] ?? null) {
                'Yes now' => 10,
                'Later' => 2,
                'I need help' => -6,
                default => 0,
            };

            return $this->clamp($score);
        }

        if ($userType === 'Recruiter') {
            $score = match ($answers['weekly_capacity'] ?? null) {
                '1-5' => 58,
                '5-20' => 74,
                '20-50' => 88,
                '50+' => 96,
                default => 60,
            };

            $score += match ($answers['has_candidates'] ?? null) {
                'Yes' => 10,
                'Some' => 4,
                'No' => -10,
                default => 0,
            };

            return $this->clamp($score);
        }

        if ($userType === 'Recruitment Agency') {
            $score = match ($answers['monthly_hiring_volume'] ?? null) {
                '1-10' => 56,
                '10-50' => 72,
                '50-100' => 86,
                '100+' => 96,
                default => 60,
            };
        }

        return $this->clamp($score);
    }

    private function scoreMatchPotential(string $userType, string $goal, array $answers): int
    {
        $score = match ($userType) {
            'Founder / Business Owner', 'Company / HR Manager' => 84,
            'Startup Founder' => 88,
            'Recruiter' => 80,
            'Recruitment Agency' => 82,
            'Job Seeker / Talent', 'Freelancer' => 74,
            'Just Exploring' => 40,
            default => 60,
        };

        if (in_array($goal, ['Hire talent', 'Outsource HR', 'Build startup systems', 'Join as recruiter', 'Collaborate as agency'], true)) {
            $score += 8;
        }

        $serviceAnswer = $answers['service_preference'] ?? $answers['startup_need'] ?? $answers['agency_need'] ?? null;

        if ($this->valueContains($serviceAnswer, 'HR outsourcing')
            || $this->valueContains($serviceAnswer, 'Full recruitment')
            || $this->valueContains($serviceAnswer, 'AI automation')
            || $this->valueContains($serviceAnswer, 'Full startup guidance')
            || $this->valueContains($serviceAnswer, 'Technology system')) {
            $score += 6;
        }

        $role = $answers['role_needed'] ?? $answers['role_applied'] ?? null;
        if (in_array($role, ['Caller', 'Customer Support', 'Sales / Cold Caller', 'Virtual Assistant', 'Recruiter'], true)) {
            $score += 6;
        }

        return $this->clamp($score);
    }

    private function scoreCollaborationPotential(string $userType, array $answers): int
    {
        $score = match ($userType) {
            'Founder / Business Owner', 'Company / HR Manager' => 64,
            'Recruiter' => 72,
            'Recruitment Agency' => 78,
            'Startup Founder' => 70,
            'Job Seeker / Talent', 'Freelancer' => 60,
            default => 42,
        };

        $score += match ($answers['service_preference'] ?? $answers['collaboration_model'] ?? $answers['partnership_model'] ?? null) {
            'Full recruitment service', 'Monthly collaboration', 'Full partnership', 'White-label recruitment support' => 18,
            'HR outsourcing', 'Agency partnership', 'Commission split', 'Client exchange', 'Candidate exchange' => 12,
            'Consultation call', 'Per-hire commission', 'Candidate database access' => 8,
            'Fast candidates' => 6,
            default => 0,
        };

        $score += match ($answers['sla_ready'] ?? null) {
            'Yes' => 10,
            'Explain it to me' => 4,
            'No' => -10,
            default => 0,
        };

        return $this->clamp($score);
    }

    private function rankFor(int $score): string
    {
        return match (true) {
            $score <= 30 => 'E-Rank / Explorer',
            $score <= 50 => 'D-Rank / Early Stage',
            $score <= 70 => 'C-Rank / Ready to Improve',
            $score <= 85 => 'B-Rank / High Potential',
            $score <= 95 => 'A-Rank / Strong Fit',
            default => 'S-Rank / Priority Lead',
        };
    }

    private function hasValue(mixed $value): bool
    {
        if (is_array($value)) {
            return $value !== [];
        }

        return is_string($value) ? trim($value) !== '' : $value !== null;
    }

    private function valueContains(mixed $value, string $needle): bool
    {
        if (is_array($value)) {
            return collect($value)->contains(fn (mixed $item): bool => is_string($item) && str_contains($item, $needle));
        }

        return is_string($value) && str_contains($value, $needle);
    }

    private function clamp(int|float $value): int
    {
        return (int) max(0, min(100, round($value)));
    }
}
