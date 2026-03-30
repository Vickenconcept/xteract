<template>
    <div>
        <TextSetup 
        v-if="['text','textual'].includes(activeElementData.blockType)"
        :textualAssets="textualAssets"
        :activeElementData="activeElementData"
        @useTextualAsset="useAsset"
        @elementCustomizer="elementCustomizer"
        @dispatchChange="dispatchChange" />

        <ImageSetup 
        v-else-if="activeElementData.blockType == 'image'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useUnsplashAsset="useAsset" />

        <VideoSetup 
        v-else-if="activeElementData.blockType == 'video'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useAsset="useAsset" />

        <ShapeSetup 
        v-else-if="activeElementData.blockType == 'shape'"
        :blockType="activeElementData.blockType"
        :shapeAssets="shapeAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useShapeAsset="useAsset" />

        <ButtonSetup 
        v-else-if="activeElementData.blockType == 'button'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer" />

        <EmojiSetup 
        v-else-if="activeElementData.blockType == 'emoji'"
        :blockType="activeElementData.blockType"
        :emojiAssets="emojiAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useEmojiAsset="useAsset" />

        <GiphySetup 
        v-else-if="activeElementData.blockType == 'giphy'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useUnsplashAsset="useAsset" />

        <BlobSetup 
        v-else-if="activeElementData.blockType == 'blob'"
        :blockType="activeElementData.blockType"
        :blobAssets="blobAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useBlobAsset="useAsset"/>

        <AudioSetup 
        v-else-if="activeElementData.blockType == 'audio'"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer" />

        <IconSetup 
        v-else-if="activeElementData.blockType == 'icon'"
        :blockType="activeElementData.blockType"
        :iconAssets="iconAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useIconAsset="useAsset" />

        <StickerSetup 
        v-else-if="activeElementData.blockType == 'sticker'"
        :blockType="activeElementData.blockType"
        :stickerAssets="stickerAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useStickerAsset="useAsset"/>

        <GestureSetup 
        v-else-if="activeElementData.blockType == 'gesture'"
        :blockType="activeElementData.blockType"
        :gestureAssets="gestureAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useGestureAsset="useAsset"/>

        <IllustrationSetup 
        v-else-if="activeElementData.blockType == 'illustration'"
        :blockType="activeElementData.blockType"
        :illustrationAssets="illustrationAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useIllustrationAsset="useAsset"/>

        <FrameSetup 
        v-else-if="activeElementData.blockType == 'frame'"
        :blockType="activeElementData.blockType"
        :frameAssets="frameAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useFrameAsset="useAsset"/>

        <LogoSetup 
        v-else-if="activeElementData.blockType == 'logo'"
        :blockType="activeElementData.blockType"
        :logoAssets="logoAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useLogoAsset="useAsset"/>

        <PatternSetup 
        v-else-if="activeElementData.blockType == 'pattern'"
        :blockType="activeElementData.blockType"
        :patternAssets="patternAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @usePatternAsset="useAsset"/>

        <PeopleSetup 
        v-else-if="activeElementData.blockType == 'people'"
        :blockType="activeElementData.blockType"
        :peopleAssets="peopleAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @usePeopleAsset="useAsset"/>

        <ProductSetup 
        v-else-if="activeElementData.blockType == 'product'"
        :blockType="activeElementData.blockType"
        :productAssets="productAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @usePeopleAsset="useAsset"/>

        <ScribbleSetup 
        v-else-if="activeElementData.blockType == 'scribble'"
        :blockType="activeElementData.blockType"
        :scribbleAssets="scribbleAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useScribbleAsset="useAsset"/>

        <AnimojiSetup 
        v-else-if="activeElementData.blockType == 'animoji'"
        :blockType="activeElementData.blockType"
        :animojiAssets="animojiAssets"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useAnimojiAsset="useAsset"/>

        <SloganSetup 
        v-else-if="activeElementData.blockType == 'slogan'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"/>

        <QuestionSetup
        v-else-if="activeElementData.blockType == 'question'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @engageDataVisibility="engageDataVisibility"/>

        <InquirySetup 
        v-else-if="activeElementData.blockType == 'inquiry'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @engageDataVisibility="engageDataVisibility"/>

        <SurveySetup
        v-else-if="activeElementData.blockType == 'survey'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @engageDataVisibility="engageDataVisibility"
        @setListBulletin="setListBulletin"/>

        <PresentationSetup 
        v-else-if="activeElementData.blockType == 'presenter'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @useAsset="useAsset"
        @videoFitting="videoFitting"/>

        <ContactusSetup 
        v-else-if="activeElementData.blockType == 'contact_us'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @engageDataVisibility="engageDataVisibility"/>

        <RequestcallbackSetup 
        v-else-if="activeElementData.blockType == 'callback'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @engageDataVisibility="engageDataVisibility" />

        <SocialmediaSetup
        v-else-if="activeElementData.blockType == 'social'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @engageDataVisibility="engageDataVisibility" />

        <ConversationSetup 
        v-else-if="activeElementData.blockType == 'conversation'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @engageDataVisibility="engageDataVisibility"/>

        <FeedbackSetup 
        v-else-if="activeElementData.blockType == 'feedback'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @engageDataVisibility="engageDataVisibility"/>

        <RatingSetup 
        v-else-if="activeElementData.blockType == 'rating'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"
        @engageDataVisibility="engageDataVisibility"/>

        <ChatSetup 
        v-else-if="activeElementData.blockType == 'chat'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"/>

        <TwitterSetup 
        v-else-if="activeElementData.blockType == 'twitter'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"/>

        <YoutubeSetup 
        v-else-if="activeElementData.blockType == 'youtube'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"/>

        <AmazonSetup 
        v-else-if="activeElementData.blockType == 'amazon'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"/>

        <ShopifyStoreSetup 
        v-else-if="activeElementData.blockType == 'shopify'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"/>

        <PaypalSetup 
        v-else-if="activeElementData.blockType == 'paypal'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"/>
        
        <PatreonSetup 
        v-else-if="activeElementData.blockType == 'patreon'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"/>

        <CoffeeSetup 
        v-else-if="activeElementData.blockType == 'coffee'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"/>

        <SoundcloudSetup
        v-else-if="activeElementData.blockType == 'soundcloud'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"/>

        <WebsiteSetup 
        v-else-if="activeElementData.blockType == 'website'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"/>

        <BlogSetup
        v-else-if="activeElementData.blockType == 'blog'"
        :blockType="activeElementData.blockType"
        @dispatchChange="dispatchChange"
        @elementCustomizer="elementCustomizer"/>

        <BoardSetup 
        v-else-if="activeElementData.blockType == 'board'"
        :data="data"
        @elementCustomizer="elementCustomizer"
        @setManualZoomLevel="setManualZoomLevel"
        @exportFlow="exportFlow"/>
    </div>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useEditorStore } from '../../stores/editorStore';
import TextSetup from './element-setups/TextSetup.vue';
import ImageSetup from './element-setups/ImageSetup.vue';
import VideoSetup from './element-setups/VideoSetup.vue';
import BoardSetup from './element-setups/BoardSetup.vue';
import ShapeSetup from './element-setups/ShapeSetup.vue';
import ButtonSetup from './element-setups/ButtonSetup.vue';
import EmojiSetup from './element-setups/EmojiSetup.vue';
import GiphySetup from './element-setups/GiphySetup.vue';
import BlobSetup from './element-setups/BlobSetup.vue';
import AudioSetup from './element-setups/AudioSetup.vue';
import IconSetup from './element-setups/IconSetup.vue';
import StickerSetup from './element-setups/StickerSetup.vue';
import GestureSetup from './element-setups/GestureSetup.vue';
import IllustrationSetup from './element-setups/IllustrationSetup.vue';
import FrameSetup from './element-setups/FrameSetup.vue';
import LogoSetup from './element-setups/LogoSetup.vue';
import PatternSetup from './element-setups/PatternSetup.vue';
import PeopleSetup from './element-setups/PeopleSetup.vue';
import ProductSetup from './element-setups/ProductSetup.vue';
import ScribbleSetup from './element-setups/ScribbleSetup.vue';
import AnimojiSetup from './element-setups/AnimojiSetup.vue';
import SloganSetup from './element-setups/SloganSetup.vue';
import QuestionSetup from './element-setups/QuestionSetup.vue';
import InquirySetup from './element-setups/InquirySetup.vue';
import SurveySetup from './element-setups/SurveySetup.vue';
import ContactusSetup from './element-setups/ContactusSetup.vue';
import RequestcallbackSetup from './element-setups/RequestcallbackSetup.vue';
import SocialmediaSetup from './element-setups/SocialmediaSetup.vue';
import ConversationSetup from './element-setups/ConversationSetup.vue';
import FeedbackSetup from './element-setups/FeedbackSetup.vue';
import RatingSetup from './element-setups/RatingSetup.vue';
import ChatSetup from './element-setups/ChatSetup.vue';
import PresentationSetup from './element-setups/PresentationSetup.vue';
import TwitterSetup from './element-setups/TwitterSetup.vue';
import YoutubeSetup from './element-setups/YoutubeSetup.vue';
import AmazonSetup from './element-setups/AmazonSetup.vue';
import ShopifyStoreSetup from './element-setups/ShopifyStoreSetup.vue'
import PaypalSetup from './element-setups/PaypalSetup.vue';
import PatreonSetup from './element-setups/PatreonSetup.vue';
import CoffeeSetup from './element-setups/CoffeeSetup.vue';
import SoundcloudSetup from './element-setups/SoundcloudSetup.vue';
import WebsiteSetup from './element-setups/WebsiteSetup.vue';
import BlogSetup from './element-setups/BlogSetup.vue';
import editorFunctool from '../../includes/editor-functool';

const props = defineProps({
    isActiveElement: Boolean,
    activeElementData: Object,
    data: Object
})
const emit = defineEmits(['dispatchChange','renderMovable','exportFlow'])

const editorStore = useEditorStore()
const textualAssets = computed(() => editorStore.getTextualAssets)
const shapeAssets = computed(() => editorStore.getShapeAssets)
const emojiAssets = computed(() => editorStore.getEmojiAssets)
const blobAssets = computed(() => editorStore.getBlobAssets)
const iconAssets = computed(() => editorStore.getIconAssets)
const stickerAssets = computed(() => editorStore.getStickerAssets)
const gestureAssets = computed(() => editorStore.getGestureAssets)
const illustrationAssets = computed(() => editorStore.getIllustrationAssets)
const frameAssets = computed(() => editorStore.getFrameAssets)
const logoAssets = computed(() => editorStore.getLogoAssets)
const patternAssets = computed(() => editorStore.getPatternAssets)
const peopleAssets = computed(() => editorStore.getPeopleAssets)
const productAssets = computed(() => editorStore.getProductAssets)
const scribbleAssets = computed(() => editorStore.getScribbleAssets)
const animojiAssets = computed(() => editorStore.getAnimojiAssets)

const featuredAssets = [
    'textuals','shapes','emojis','blob','icons','stickers',
    'gestures','illustrations','frames','logos','patterns',
    'people','products','scribbles','animojis'
]

function dispatchChange(data){
    emit('dispatchChange', data)
}

function useAsset(data){
    editorFunctool.use_this_asset(data, (res) => {
        emit('renderMovable', res)
    })
}

function elementCustomizer(data){
    editorFunctool.element_customizer(data, (res) => {
        emit('renderMovable', res)
    })
}

function engageDataVisibility(data){
    editorFunctool.engage_data_visibility(data.state, data.data_name, (res) => {
        emit('renderMovable', res)
    })
}

function setListBulletin(val){
    editorFunctool.set_list_bulletin(val)
}

function setManualZoomLevel(data, value){
    editorFunctool.set_manual_zoom_level(data, value)
}

function videoFitting(status){
    editorFunctool.videoFitting(status, (res) => {
        emit('renderMovable', res)
    })
}

function exportFlow(data){
    emit('exportFlow', data)
}

onMounted(() => {
    for(let asset of featuredAssets){
        editorStore.fetchElementAssets(asset, (res) => {})
    }
})
</script>

<style>

</style>