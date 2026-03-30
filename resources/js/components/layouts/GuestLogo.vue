<template>
    <div>
        <router-link :to="{name: 'Login'}">
            <img class="mx-auto h-24 w-auto" :src="helper.siteUrl+'/xteract-temp-logo.png'" :alt="helper.siteName" />
        </router-link>
    </div>
</template>

<script setup>
import helper from '../../includes/helper';

</script>

<style>

</style>