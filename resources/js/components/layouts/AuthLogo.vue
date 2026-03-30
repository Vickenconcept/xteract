<template>
    <div>
        <router-link :to="{name: 'Dashboard'}">
            <img class="h-8 w-8" :src="helper.siteUrl+'/xteract-temp-favicon-white.png'" :alt="helper.siteName" />
        </router-link>
    </div>
</template>

<script setup>
import helper from '../../includes/helper';

</script>

<style>

</style>