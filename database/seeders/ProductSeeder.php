<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\ProductTransaction;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Product::truncate();
        ProductTransaction::truncate();

        Product::insert([
            ['product_id'=>'415729', 'name'=>'Xteract Front-End Edition', 'funnel'=>'FE', 'created_at'=>now(), 'updated_at'=>now()],
            ['product_id'=>'415879', 'name'=>'Xteract Bundle Edition', 'funnel'=>'Bundle', 'created_at'=>now(), 'updated_at'=>now()],
            ['product_id'=>'415853', 'name'=>'Xteract Fast-Pass', 'funnel'=>'OTO1', 'created_at'=>now(), 'updated_at'=>now()],
            ['product_id'=>'415855', 'name'=>'Xteract Fast-Pass', 'funnel'=>'OTO1', 'created_at'=>now(), 'updated_at'=>now()],
            ['product_id'=>'415863', 'name'=>'DFY Website Engagement Agency Setup', 'funnel'=>'OTO2', 'created_at'=>now(), 'updated_at'=>now()],
            ['product_id'=>'415865', 'name'=>'DFY Website Engagement Agency Setup', 'funnel'=>'OTO2', 'created_at'=>now(), 'updated_at'=>now()],
            ['product_id'=>'415867', 'name'=>'Unlimited Traffic', 'funnel'=>'OTO3', 'created_at'=>now(), 'updated_at'=>now()],
            ['product_id'=>'415869', 'name'=>'Unlimited Traffic', 'funnel'=>'OTO3', 'created_at'=>now(), 'updated_at'=>now()],
            ['product_id'=>'415871', 'name'=>'Reseller License', 'funnel'=>'OTO4', 'created_at'=>now(), 'updated_at'=>now()],
            ['product_id'=>'415873', 'name'=>'Reseller License', 'funnel'=>'OTO4', 'created_at'=>now(), 'updated_at'=>now()],
            ['product_id'=>'415875', 'name'=>'Affiliate Marketing Course', 'funnel'=>'OTO5', 'created_at'=>now(), 'updated_at'=>now()],
            ['product_id'=>'415877', 'name'=>'Affiliate Marketing Course', 'funnel'=>'OTO5', 'created_at'=>now(), 'updated_at'=>now()],
        ]);
    }
}
