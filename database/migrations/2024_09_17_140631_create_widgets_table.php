<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('widgets', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('website');
            $table->string('layout');
            $table->integer('layout_height')->default(100);
            $table->integer('layout_width')->default(100);
            $table->string('logo')->nullable();
            $table->string('app_id');
            $table->unSignedBigInteger('user_id');
            $table->timestamps();
            $table->index('user_id');
            $table->index('app_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('widgets');
    }
};
