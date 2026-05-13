<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('hiring_applications', function (Blueprint $table): void {
            $table->id();
            $table->string('full_name');
            $table->string('email');
            $table->string('whatsapp', 50);
            $table->string('country', 100);
            $table->string('role_applied');
            $table->string('experience_level', 100);
            $table->json('languages');
            $table->string('availability', 100);
            $table->string('expected_salary', 100)->nullable();
            $table->text('voice_sample_url')->nullable();
            $table->text('cv_url')->nullable();
            $table->text('notes')->nullable();
            $table->string('status', 50)->default('new');
            $table->timestamps();

            $table->index(['status', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('hiring_applications');
    }
};
