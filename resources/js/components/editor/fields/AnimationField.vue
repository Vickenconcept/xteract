<template>
    <div>
        <label for="animation" class="block w-full text-sm font-medium leading-6 text-gray-900">Animation</label>
        <select v-model="animation" history_type="animation" history_data="animation" class="editor_animation_field block w-full mt-2 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:max-w-xs sm:text-sm sm:leading-6">
            <option selected="" value="">None</option>
            <option value="bounce">Bounce</option>
            <option value="flash">Flash</option>
            <option value="fadeIn">Fade</option>
            <option value="flip">Flip</option>
            <option value="jackInTheBox">Jack InThe Box</option>
            <option value="jello">Jello</option>
            <option value="heartBeat">Heart beat</option>
            <option value="pulse">Pulse</option>
            <option value="rollIn">Roll In</option>
            <option value="rubberBand">Rubber Band</option>
            <option value="shakeX">Shake Horizontally</option>
            <option value="shakeY">ShakeVertically</option>
            <option value="headShake">Headshake</option>
            <option value="rotateIn">Rotate</option>
            <option value="swing">Swing</option>
            <option value="tada">Tada</option>
            <option value="wobble">Wobble</option>
            <option value="zoomIn">Zoom In</option>
            <optgroup label="Drop Entrances">
                <option value="backInDown">Drop Down</option>
                <option value="backInUp">Drop Up</option>
                <option value="backInRight">Drop Right</option>
                <option value="backInLeft">Drop Left</option>
            </optgroup>
            <optgroup label="Bounce Entrances">
                <option value="bounceInDown">Bounce Down</option>
                <option value="bounceInUp">Bounce Up</option>
                <option value="bounceInRight">Bounce Right</option>
                <option value="bounceInLeft">Bounce Left</option>
            </optgroup>
            <optgroup label="Fading Entrances">
                <option value="fadeInDown">Fading Down</option>
                <option value="fadeInUp">Fading Up</option>
                <option value="fadeInRight">Fading Right</option>
                <option value="fadeInLeft">Fading Left</option>
                <option value="fadeInTopRight">Fading Top - Right</option>
                <option value="fadeInTopLeft">Fading Top - Left</option>
                <option value="fadeInBottomRight">Fading Bottom - Right</option>
                <option value="fadeInBottomLeft">Fading Bottom - Left</option>
            </optgroup>
            <optgroup label="Flip Entrances">
                <option value="flipInY">Flip Vertically</option>
                <option value="flipInX">Flip Horizontally</option>
            </optgroup>
            <optgroup label="Lightspeed Entrances">
                <option value="lightSpeedInRight">Lightspeed Right</option>
                <option value="lightSpeedInLeft">Lightspeed Left</option>
            </optgroup>
            <optgroup label="Rotate Entrances">
                <option value="rotateInDownLeft">Rotate Down - Left</option>
                <option value="rotateInDownRight">Rotate Down - Right</option>
                <option value="rotateInUpLeft">Rotate Up - Left</option>
                <option value="rotateInUpRight">Rotate Up - Right</option>
            </optgroup>
            <optgroup label="Zoom Entrances">
                <option value="zoomInDown">Zoom Down</option>
                <option value="zoomInUp">Zoom Up</option>
                <option value="zoomInRight">Zoom Right</option>
                <option value="zoomInLeft">Zoom Left</option>
            </optgroup>
            <optgroup label="Slide Entrances">
                <option value="slideInDown">Slide Down</option>
                <option value="slideOutUp">Slide Up</option>
                <option value="slideOutRight">Slide Right</option>
                <option value="slideOutLeft">Slide Left</option>
            </optgroup>
        </select>
    </div>
</template>

<script setup>

let animation = defineModel()

</script>

<style>

</style>