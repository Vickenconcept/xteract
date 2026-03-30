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
        Schema::create('flows', function (Blueprint $table) {
            $table->id();
            $table->string('name')->nullable();
            $table->bigInteger('views')->default(0);
            $table->bigInteger('clicks')->default(0);
            $table->bigInteger('audience')->default(0);
            $table->decimal('conversion', total: 8, places: 2)->default(0);
            $table->boolean('published')->default(true);
            $table->string('url_tag')->nullable();
            $table->string('page_title')->nullable();
            $table->text('page_description')->nullable();
            $table->text('page_content')->nullable();
            $table->unSignedBigInteger('widget_id')->nullable();
            $table->boolean('visibility_onpage_load')->default(false);
            $table->boolean('visibility_onpage_exit')->default(false);
            $table->boolean('visibility_onscroll_percent')->default(false);
            $table->boolean('visibility_onclick')->default(false);
            $table->string('visibility_onclick_element')->nullable();
            $table->string('display_position')->default('bottom_right');
            $table->boolean('display_as_modal')->default(false);
            $table->boolean('display_auto_expand')->default(false);
            $table->boolean('display_allow_sharing')->default(true);
            $table->boolean('display_allow_fullscreen')->default(true);
            $table->boolean('display_allow_close')->default(false);
            $table->text('google_analytics_code')->nullable();
            $table->text('facebook_analytics_code')->nullable();
            $table->longText('other_script_code')->nullable();
            $table->longText('flow_elements')->nullable();
            $table->unSignedBigInteger('user_id');
            $table->bigInteger('flow_hash')->default(0);
            $table->timestamps();
            $table->unique('flow_hash');
            $table->index('url_tag');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('flows');
    }
};
