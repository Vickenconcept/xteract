<template>
    <div>
        <label for="fontFamily" class="block text-sm font-medium leading-6 text-gray-900">Font family</label>
        <select v-model="fontModel" class="block w-full mt-2 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-300 sm:max-w-xs sm:text-sm sm:leading-6">
            <optgroup label="--- Decorative ---">
                <option style="font-family: bonbon" value="bonbon">Bonbon
                </option>
                <option style="font-family: codystar" value="codystar">Codystar
                </option>
                <option style="font-family: diplomata" value="diplomata">Diplomata
                </option>
                <option style="font-family: emblema one" value="emblema one">Emblema
                    One</option>
                <option style="font-family: fugaz one" value="fugaz one">Fugaz One
                </option>
                <option style="font-family: kavoon" value="kavoon">Kavoon
                </option>
                <option style="font-family: life savers" value="life savers">Life
                    Savers</option>
                <option style="font-family: limelight" value="limelight">Limelight
                </option>
                <option style="font-family: lobster" value="lobster">Lobster
                </option>
                <option style="font-family: Londrina Outline" value="Londrina Outline">
                    Londrina Outline</option>
            </optgroup>
            <optgroup label="--- Fancy &amp; Cursive ---">
                <option style="font-family: akronim" value="akronim">Akronim
                </option>
                <option style="font-family: almendra display" value="almendra display">
                    Almendra Display</option>
                <option style="font-family: astloch" value="astloch">Astloch
                </option>
                <option style="font-family: clicker script" value="clicker script">
                    Clicker Script</option>
                <option style="font-family: grand hotel" value="grand hotel">Grand
                    Hotel</option>
                <option style="font-family: great vibes" value="great vibes">Great
                    Vibes</option>
                <option style="font-family: league script" value="league script">League
                    Script</option>
                <option style="font-family: lily script one" value="lily script one">Lily
                    Script One</option>
                <option style="font-family: oleo script" value="oleo script">Oleo
                    Script</option>
                <option style="font-family: pacifico" value="pacifico">Pacifico
                </option>
            </optgroup>
            <optgroup label="--- Fun &amp; Funky ---">
                <option style="font-family: Bangers" value="Bangers">Bangers
                </option>
                <option style="font-family: Butterfly Kids" value="Butterfly Kids">
                    Butterfly Kids</option>
                <option style="font-family: Chewy" value="Chewy">Chewy</option>
                <option style="font-family: Fascinate" value="Fascinate">Fascinate
                </option>
                <option style="font-family: Faster One" value="Faster One">Faster
                    One</option>
                <option style="font-family: Flavors" value="Flavors">Flavors
                </option>
                <option style="font-family: Luckiest Guy" value="Luckiest Guy">
                    Luckiest Guy</option>
                <option style="font-family: Shojumaru" value="Shojumaru">Shojumaru
                </option>
                <option style="font-family: Slackey" value="Slackey">Slackey
                </option>
            </optgroup>
            <optgroup label="--- Handwriting ---">
                <option style="font-family: Carter One" value="Carter One">Carter
                    One</option>
                <option style="font-family: Crafty Girls" value="Crafty Girls">Crafty
                    Girls</option>
                <option style="font-family: Delius Swash Caps" value="Delius Swash Caps">
                    Delius Swash Caps</option>
                <option style="font-family: Gloria Hallelujah" value="Gloria Hallelujah">
                    Gloria Hallelujah</option>
                <option style="font-family: Happy Monkey" value="Happy Monkey">Happy
                    Monkey</option>
                <option style="font-family: Lemon" value="Lemon">Lemon</option>
                <option style="font-family: Maven Pro" value="Maven Pro">Maven Pro
                </option>
                <option style="font-family: Sarina" value="Sarina">Sarina
                </option>
                <option style="font-family: Rock Salt" value="Rock Salt">Rock Salt
                </option>
                <option style="font-family: Vampiro One" value="Vampiro One">Vampiro
                    One</option>
            </optgroup>
            <optgroup label="--- Scary &amp; Dark ---">
                <option style="font-family: Butcherman" value="Butcherman">
                    Butcherman</option>
                <option style="font-family: Caesar Dressing" value="Caesar Dressing">
                    Caesar Dressing</option>
                <option style="font-family: Creepster" value="Creepster">Creepster
                </option>
                <option style="font-family: Eater" value="Eater">Eater</option>
                <option style="font-family: Iceberg" value="Iceberg">Iceberg
                </option>
                <option style="font-family: Metal Mania" value="Metal Mania">Metal
                    Mania</option>
                <option style="font-family: Nosifer" value="Nosifer">Nosifer
                </option>
                <option style="font-family: Underdog" value="Underdog">Underdog
                </option>
                <option style="font-family: UnifrakturCook" value="UnifrakturCook">
                    UnifrakturCook</option>
                <option style="font-family: UnifrakturMaguntia" value="UnifrakturMaguntia">
                    UnifrakturMaguntia</option>
            </optgroup>
            <optgroup label="--- Simple &amp; Modern ---">
                <option style="font-family: Abel" value="Abel">Abel</option>
                <option style="font-family: Allerta" value="Allerta">Allerta
                </option>
                <option style="font-family: Amaranth" value="Amaranth">Amaranth
                </option>
                <option style="font-family: Archivo" value="Archivo">Archivo
                </option>
                <option style="font-family: arial" value="arial">Arial</option>
                <option style="font-family: Calibri" value="Calibri">Calibri
                </option>
                <option style="font-family: Carme" value="Carme">Carme</option>
                <option style="font-family: Chivo" value="Chivo">Chivo</option>
                <option style="font-family: Concert One" value="Concert One">Concert
                    One</option>
                <option style="font-family: Georgia" value="Georgia">Georgia
                </option>
                <option style="font-family: Lato" value="Lato">Lato</option>
                <option style="font-family: Manrope" value="Manrope">Manrope
                </option>
                <option style="font-family: Montserrat" value="Montserrat">
                    Montserrat</option>
                <option style="font-family: Muli" value="Muli">Muli</option>
                <option style="font-family: Offside" value="Offside">Offside
                </option>
                <option style="font-family: Oswald" value="Oswald">Oswald
                </option>
                <option style="font-family: Poppins" value="Poppins">Poppins
                </option>
                <option style="font-family: Quicksand" value="Quicksand">Quicksand
                </option>
                <option style="font-family: Times New Roman" value="Times New Roman">
                    Times New Roman</option>
                <option style="font-family: Ubuntu" value="Ubuntu">Ubuntu
                </option>
                <option style="font-family: Verdana" value="Verdana">Verdana
                </option>
            </optgroup>
        </select>
    </div>
</template>

<script setup>

let fontModel = defineModel()

</script>

<style>

</style>