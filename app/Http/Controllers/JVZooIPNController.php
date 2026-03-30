<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\User;
use App\Models\ProductTransaction;
use App\Notifications\UserCreationNotification;
use App\Notifications\UserUpgradeNotification;
use App\Notifications\UserRefundNotification;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\DB;
use Log;
use Exception;

class JVZooIPNController extends Controller
{
    public function JVZoo(Request $request)
    {
        $data = $request->all();

        if(!isset($_POST["cverify"])){

            return response()->json([
                'message' => 'Verification Failed!'
            ],422);
        }

        $TYPE = isset($data['ctransaction']) ? $data['ctransaction'] : 'SALE';

        $d = array("TYPE"           => $TYPE,
                "EMAIL"             => isset($data['ccustemail']) ? $data['ccustemail'] : null,
                "TRANSACTION_ID"    => isset($data["ctransreceipt"]) ? $data["ctransreceipt"] : null,
                "PRODUCT_ID"        => isset($data['cproditem']) ? $data['cproditem'] : null );

        if(!$d['PRODUCT_ID'] || !$d['EMAIL'] || !$d['TRANSACTION_ID']  ){

            return response()->json([
                'message' => 'Item does not exist.'
            ], 404);
        }

        switch ($TYPE) {
            case 'SALE':
                try {
                    return response()->json([
                        'message' => $this->createUser($d)
                    ]);
                } catch (\Throwable $th) {
                    Log::info($th);
                    return response()->json([
                        'message' => $th->getMessage()
                    ],422);
                }

                break;
            case 'RFND':
                try {
                    return response()->json([
                        'message' => $this->detachUser($d)
                    ]);
                } catch (\Throwable $th) {
                    Log::info($th);
                    return response()->json([
                        'message' => $th->getMessage()
                    ],422);
                }

                break;
        }
    }

    private function createUser($data)
    {
        $product = Product::where('product_id', $data['PRODUCT_ID'])->first();

        if(!$product){
            throw new Exception("Product Validation Failed!", 1);
        }

        $email = $data['EMAIL'];
        $password = false;
        $user = User::where('email', $email)->first();
        
        if(!$user){
            $password = Str::random(10);

            $newUser = User::create([
                'name' => substr($email, 0, strpos($email, '@')),
                'email' => $email,
                'password' => bcrypt($password),
                'created_by' => 1,
            ])->assignRole($product->funnel);

            ProductTransaction::create([
                'user_id'           => $newUser->id,
                'product_id'        => $data['PRODUCT_ID'],
                'transaction_id'    => $data['TRANSACTION_ID'],
                'transaction_type'  => 'SALE'
            ]);

            Notification::send($newUser, new UserCreationNotification([
                'username'=> $newUser->name, 
                'email' => $email,
                'password'=> $password,
                'product' => $product->name
            ]));

            return 'User Created Successfully!';
        }else {
            $role = Role::select('roles.name as name','mr.model_id')
                ->join('model_has_roles as mr','roles.id', '=', 'mr.role_id')
                ->where('mr.model_id', $user->id)
                ->first();

            if($role && $product->funnel != $role->name){
                $user->removeRole($role->name);
                $user->assignRole($product->funnel);

                ProductTransaction::create([
                    'user_id'           => $user->id,
                    'product_id'        => $data['PRODUCT_ID'],
                    'transaction_id'    => $data['TRANSACTION_ID'],
                    'transaction_type'  => 'SALE'
                ]);

                Notification::send($user, new UserUpgradeNotification([
                    'username'=> $user->name, 
                    'product' => $role->funnel
                ]));

                return 'Package Upgraded!';
            }else if(!$role) {
                throw new Exception("Existing user did not subscribe to a package", 1);
            }
        }
    }

    private function detachUser($d)
    {
        // detach user role
        $user = User::where('email', $d['EMAIL'])->first(); 
        $product = Product::where('product_id', $d['PRODUCT_ID'])->first();

        if(!$product){
            throw new Exception("Product Validation Failed!", 1);
        }

        if($user){
            $role = Role::select('roles.name as name','mr.model_id')
                ->join('model_has_roles as mr','roles.id', '=', 'mr.role_id')
                ->where('mr.model_id', $user->id)
                ->first();

            if($role){
                $user->removeRole($role->name);
                $user->delete();

                ProductTransaction::create([
                    'user_id'           => $user->id,
                    'product_id'        => $d['PRODUCT_ID'],
                    'transaction_id'    => $d['TRANSACTION_ID'],
                    'transaction_type'  => 'RFND'
                ]);
    
                Notification::send($user, new UserRefundNotification([
                    'username'=> $user->name, 
                    'product' => $product->name
                ]));
    
                return 'User Detached';
            }
        }
    }

    public function jvzipnVerification() 
    {
        $secretKey = "lckn6Mez43k5df";
        $pop = "";
        $ipnFields = array();

        foreach ($_POST AS $key => $value) {
            if ($key == "cverify") {
                continue;
            }
            $ipnFields[] = $key;
        }
        sort($ipnFields);
        foreach ($ipnFields as $field) {
            // if Magic Quotes are enabled $_POST[$field] will need to be
            // un-escaped before being appended to $pop
            $pop = $pop . $_POST[$field] . "|";
        }
        $pop = $pop . $secretKey;
        if ('UTF-8' != mb_detect_encoding($pop))
        {
            $pop = mb_convert_encoding($pop, "UTF-8");
        }
        $calcedVerify = sha1($pop);
        $calcedVerify = strtoupper(substr($calcedVerify,0,8));
        return $calcedVerify == $_POST["cverify"];
    }
}
