<?php

namespace App\Services;

class IveeLeadRoutingService
{
    public function determine(string $userType, int $score): array
    {
        if ($this->isBusinessLead($userType) && $score > 70) {
            return [
                'lead_tag' => 'hot_lead',
                'recommended_action' => 'Book Recruitment Call',
                'cta_type' => 'calendly_recruitment',
                'cta_url' => config('ivee.calendly.recruitment'),
            ];
        }

        if ($this->isBusinessLead($userType)) {
            return [
                'lead_tag' => 'nurture_lead',
                'recommended_action' => 'Request Consultation',
                'cta_type' => 'whatsapp',
                'cta_url' => null,
            ];
        }

        if (in_array($userType, ['Job Seeker / Talent', 'Freelancer'], true)) {
            return [
                'lead_tag' => 'candidate_ready',
                'recommended_action' => 'Complete Hiring Application',
                'cta_type' => 'apply_form',
                'cta_url' => rtrim((string) config('ivee.frontend_url'), '/').'/apply',
            ];
        }

        if ($userType === 'Recruiter') {
            return [
                'lead_tag' => 'recruiter_partner',
                'recommended_action' => 'Apply as Ivee Recruiter Partner',
                'cta_type' => 'calendly_partnership',
                'cta_url' => config('ivee.calendly.partnership'),
            ];
        }

        if ($userType === 'Recruitment Agency') {
            return [
                'lead_tag' => 'agency_partner',
                'recommended_action' => 'Book Partnership Call',
                'cta_type' => 'calendly_partnership',
                'cta_url' => config('ivee.calendly.partnership'),
            ];
        }

        if ($userType === 'Startup Founder') {
            return [
                'lead_tag' => 'founder_os_lead',
                'recommended_action' => 'Book Startup Clarity Call',
                'cta_type' => 'calendly_startup',
                'cta_url' => config('ivee.calendly.startup'),
            ];
        }

        return [
            'lead_tag' => 'explorer',
            'recommended_action' => 'Get Guidance',
            'cta_type' => 'whatsapp',
            'cta_url' => null,
        ];
    }

    private function isBusinessLead(string $userType): bool
    {
        return in_array($userType, ['Founder / Business Owner', 'Company / HR Manager'], true);
    }
}
