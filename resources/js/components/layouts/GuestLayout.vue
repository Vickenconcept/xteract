<template>
    <div>
        <vue-progress-bar></vue-progress-bar>
        <div class="v178_49">
            <div class="v195_398"></div>
            <div class="v178_50"></div>
            <div class="v178_95">
                <div class="v178_96"></div>
                
                <router-view></router-view>

                <div class="v178_116">
                    <div class="v178_117">
                        <span class="v178_118 brand-name">
                            <!-- <router-link :to="{name: 'Login'}">Xteract</router-link> -->
                            <router-link :to="{name: 'Login'}">
                                <img src="/components/images/Xteract.png" alt="" class="" width="116" height="32">
                            </router-link>
                        </span>
                    </div>
                </div>
            </div>
            <div class="v199_445">
                <div class="v193_392"></div>
                <div class="v193_394"></div>
                <div class="v193_393"></div>
                <div class="v197_410">
                    <div class="v197_411"></div>
                    <div class="v197_433"></div>
                </div>
                <div class="v199_449"></div>
                <div class="v199_450"></div>
                <div class="v199_443"></div>
                <div class="v197_437"></div>
            </div>
        </div>
    </div>
</template>

<script setup>
import '../../../css/component.css'

</script>

<style>
.brand-name{
    background: var(--Linear, linear-gradient(90deg, #FF80AE 0%, #CD89FF 100%));
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}
</style>