import notify from "./notify";
import helper from "./helper";

let answer_tags = ["i", "ii", "iii", "iii"];
let answer_tags_array = [
  ["A", "B", "C", "D"],
  ["a", "b", "c", "d"],
  ["i", "ii", "iii", "iv"],
  [1, 2, 3, 4],
  ["⭐", "⭐", "⭐", "⭐"],
];

// CHANGE ANCHOR COLORS BASED ON EDITOR BACKGROUND COLOR
function changeAnchorsColor(){
    setTimeout(() => {
        let editorWrapper = document.querySelector('#editor-wrapper'),
            moveableControl = document.querySelectorAll('.moveable-control'),
            moveableLine = document.querySelectorAll('.moveable-line');

        if(editorWrapper.style.backgroundColor == "rgb(255, 255, 255)"){
            for(let control of moveableControl){
                control.style.background = "var(--color)"
                control.style.borderColor = "var(--color)"
            }
            for(let line of moveableLine){
                line.style.background = "var(--color)"
            }
        }else{
            for(let control of moveableControl){
                control.style.background = "var(--white_color)"
                control.style.borderColor = "var(--white_color)"
            }
            for(let line of moveableLine){
                line.style.background = "var(--white_color)"
            }
        }
    }, 200);
}

function removeElement(){
    let active_editor_target_element = document.querySelector('.active_editor_target_element')
    if(active_editor_target_element 
        && active_editor_target_element.getAttribute('active_block_type') != 'board'){
        active_editor_target_element.remove()
    }
}

function duplicateElement(){
    let active_editor_target_element = document.querySelector('.active_editor_target_element')
    if(active_editor_target_element 
        && active_editor_target_element.getAttribute('active_block_type') != 'board'){
            return active_editor_target_element.cloneNode(true);
    }
}

function getActiveElementData(elem){
    // if(elem.hasAttribute('blocks_is')){
    // let blocks_is = elem.getAttribute("blocks_is")
    // let active_block_type = elem.getAttribute("active_block_type")
    
    // if(blocks_is === 'brick'){
    //     return getActiveBlockContent(active_block_type, elem)
    // }else if(blocks_is === 'engage'){

    // }else if(blocks_is === 'card'){

    // }}
}

$('body').on('click', '.editor_target_element', function(e){
    let blocks_is = $(this).attr('blocks_is')

    if(blocks_is === 'brick' || blocks_is === 'engage' || blocks_is === 'card'){
        setTimeout(() => set_active_element_data_to_field($(this)), 500)
    }
})

function set_active_element_data_to_field(e){
    let active_block_type = e.attr('active_block_type')

    switch(active_block_type){
        case 'slogan':
        case 'text':
        case 'button':
        case 'chat':
            $('.editor_brick_text_field').val(e.text())
            break;
        case 'textual':
            $('.editor_brick_text_field').val('')
            break;
        case 'image':
            $('.editor_brick_image_field').val(e.attr('src'))
            if(e.css('width')){
                let widthVal = parseInt(e.css('width').replace('px',''));
                $('.editor_width_field').val(widthVal)
            }
            if(e.css('height') && e.css('heigth') != 'inherit'){
                let heightVal = parseInt(e.css('height').replace('px',''));
                $('.editor_height_field').val(heightVal)
            }
            break;
        case 'video':
            $('.editor_brick_image_field').val(e.attr('src'))
            if(e.css('width')){
                let widthVal = parseInt(e.css('width').replace('px',''));
                $('.editor_width_field').val(widthVal)
            }
            if(e.css('height') && e.css('heigth') != 'inherit'){
                let heightVal = parseInt(e.css('height').replace('px',''));
                $('.editor_height_field').val(heightVal)
            }
            break;
        case 'shape':
            if(e.css('width')){
                let widthVal = parseInt(e.css('width').replace('px',''));
                $('.editor_width_field').val(widthVal)
            }
            if(e.css('height') && e.css('heigth') != 'inherit'){
                let heightVal = parseInt(e.css('height').replace('px',''));
                $('.editor_height_field').val(heightVal)
            }
            break;
        case 'emoji':
            if(e.css('width')){
                let widthVal = parseInt(e.css('width').replace('px',''));
                $('.editor_width_field').val(widthVal)
            }
            if(e.css('height') && e.css('heigth') != 'inherit'){
                let heightVal = parseInt(e.css('height').replace('px',''));
                $('.editor_height_field').val(heightVal)
            }
            break;
        case 'giphy':
            if(e.css('width')){
                let widthVal = parseInt(e.css('width').replace('px',''));
                $('.editor_width_field').val(widthVal)
            }
            if(e.css('height') && e.css('heigth') != 'inherit'){
                let heightVal = parseInt(e.css('height').replace('px',''));
                $('.editor_height_field').val(heightVal)
            }
            break;
        case 'audio':
            // $('.editor_brick_image_field').val(e.attr('src'))
            if(e.css('width')){
                let widthVal = parseInt(e.css('width').replace('px',''));
                $('.editor_width_field').val(widthVal)
            }
            if(e.css('height') && e.css('heigth') != 'inherit'){
                let heightVal = parseInt(e.css('height').replace('px',''));
                $('.editor_height_field').val(heightVal)
            }
            break;
        case 'question':
        case 'inquiry':
        case 'survey':
        case 'contact_us':
        case 'callback':
        case 'social':
        case 'conversation':
        case 'feedback':
        case 'rating':
            $('.header_title_field').val(e.find('.card_block_title').text())
            if(active_block_type == 'survey'){
                e.find('.answer_text').each(function(i,el){
                    $(`.survey_answer_${i+1}`).val($(this).text())
                })
                e.find('input').each(function(i,el) {
                    if($(this).attr('data_name') == 'redirect_link'){
                        $('.redirect_link_field').val($(this).val())
                    }
                })
            }
            if(active_block_type == 'contact_us'){
                e.find('input').each(function(i,el) {
                    if($(this).attr('data_name') == 'recipient'){
                        $('.message_email_field').val($(this).val())
                    }
                    if($(this).attr('data_name') == 'redirect_link'){
                        $('.redirect_link_field').val($(this).val())
                    }
                })
            }
            if(['question','inquiry','callback','rating'].includes(active_block_type)){
                e.find('input').each(function(i,el) {
                    if($(this).attr('data_name') == 'redirect_link'){
                        $('.redirect_link_field').val($(this).val())
                    }
                })
            }
            if(active_block_type == 'social'){
                let accountlink = null
                e.find('.social_media_handle').each(function(i,el){
                    if($(this).attr('onclick')){
                        accountlink = $(this).attr('onclick').split("'")[1]

                        if($(this).attr('data_name') == 'facebook')
                            $('.facebook_link_field').val(accountlink)
                        else if($(this).attr('data_name') == 'twitter')
                            $('.twitter_link_field').val(accountlink)
                        else if($(this).attr('data_name') == 'instagram')
                            $('.instagram_link_field').val(accountlink)
                        else if($(this).attr('data_name') == 'linkedin')
                            $('.linkedin_link_field').val(accountlink)
                    }
                })
            }
            if(active_block_type == 'conversation'){
                e.find('input').each(function(i,el) {
                    if($(this).attr('data_name') == 'phone_call_recipient'){
                        $('.phone_call_field').val($(this).val())
                    }else if($(this).attr('data_name') == 'sms_recipient'){
                        $('.instant_sms_phone_field').val($(this).val())
                    }else if($(this).attr('data_name') == 'telegram_recipient'){
                        $('.telegram_link_field').val($(this).val())
                    }else if($(this).attr('data_name') == 'whatsapp_recipient'){

                        // $('.whatsapp_channel_link_field').val($(this).val())
                        // $('.whatsapp_phone_field').val($(this).val())
                    }
                })
            }
            break;
        case 'presenter':
            $('.editor_brick_image_field').val(e.find("video").attr( "src" ))
            break;
        case 'amazon':
        case 'shopify':
            let productPhoto = e.find('img').attr('src'),
                productLabel = e.find('.card_block_ticker').text(),
                productName = e.find('.card_block_name').text(),
                productPrice = e.find('.card_block_username').text().replace('$','');
            let productPriceMain = parseFloat(productPrice);
            
            $('#editor_url_field-ProductPhoto').val(productPhoto)
            $('#editor_text_field-ProductName').val(productName)
            $('#editor_number_field-ProductPrice').val(productPriceMain)
            $('#editor_text_field-ProductLabel').val(productLabel)
            break;
        case 'paypal':
        case 'coffee':
        case 'patreon':
            $('.editor_brick_text_field').val(e.find('.card_block_title').text())
            break;
    }
    if(e.attr('animation')){
        $('.editor_animation_field').val(e.attr('animation'))
    }
    if(e.css('width')){
        let widthVal = parseInt(e.css('width').replace('px',''));
        $('.editor_width_field').val(widthVal)
    }
    if(e.css('height') && e.css('heigth') != 'inherit'){
        let heightVal = parseInt(e.css('height').replace('px',''));
        $('.editor_height_field').val(heightVal)
    }
}

function setActiveElementData(data){
    let active_editor_target_element = document.querySelector('.active_editor_target_element')
    let blocks_is = active_editor_target_element.getAttribute("blocks_is")
    let active_block_type = active_editor_target_element.getAttribute("active_block_type")

    if(blocks_is === 'brick'){
        getActiveBlockContent(active_block_type, active_editor_target_element, data)
    }else if(blocks_is === 'engage'){

    }else if(blocks_is === 'card'){

    }
}

function getActiveBlockContent(type, elem, data=null){
    let content;
    console.log(type)
    switch (type) {
        case 'text':
            if(data && Object.keys(data).length){
                elem.innerText = data.textContent
                if(data.onClick === 'link' && data.onClickLink){
                    elem.setAttribute('onclick', `window.open('${data.onClickLink}', '_self'); return false;`)
                    elem.setAttribute('sequence', data.onClickLink)
                    elem.setAttribute("sequence_type", "link");
                }else if(data.onClick === 'sequence' && data.flow){
                    let url = `../render/${data.flow}?track=true`;
                    elem.setAttribute('onclick', `window.open('${url}', '_self'); return false;`)
                    elem.setAttribute('sequence', data.flow)
                    elem.setAttribute("sequence_type", "sequence")
                }else{
                    elem.removeAttribute("onclick")
                    elem.removeAttribute("sequence")
                    elem.removeAttribute("sequence_type")
                }
            }else{
                content = elem.innerText
            }
            break;
        case 'textual': 
            break;
        case 'image':
            content = elem.src
            break;
    
        default:
            break;
    }
    return content
}

function remove_editor_active_class(renderMovable){
    renderMovable(false)
    let active_editor_element = $(".active_editor_target_element")
    if(active_editor_element){
        active_editor_element.remove();
    }
}

function use_this_asset(asset, renderMovable){
    switch (asset.type){
        case "image":
        case "video":
        case "audio":
            if (asset.item.indexOf(".svg") > -1) {
                element_customizer({
                    type: 'attribute',
                    name: 'src',
                    item: asset.item
                }, (res) => {
                    renderMovable(res)
                });
            }else {
                element_customizer({
                    type: 'attribute',
                    name: 'src',
                    item: asset.item
                }, (res) => {
                    renderMovable(res)
                });
            }
            break;
        case "textual":
            if ($(".active_editor_target_element").attr("active_block_type") == "text"){
                let transform_value = $(".active_editor_target_element").css("transform");

                $(".active_editor_target_element").remove();
                renderMovable(false)

                let block_to_render = `<img style="transform: ${transform_value}; object-fit: contain; width: 150px; height: inherit;" src="${asset.item}" blocks_is="brick" active_block_type="textual" class="editor_target_element active_editor_target_element"/>`;
                $(".editor_target_element_container").append(block_to_render);

                setTimeout(() => {
                    $(".active_editor_target_element").trigger("click");
                    renderMovable(true)
                }, 200);
            }else {
                $(".active_editor_target_element").attr("src", asset.item)
            }
            break;
        case "text":
            element_customizer({
                type: "text", 
                name: null, 
                item: asset.tiem
            }, (res) => {
                renderMovable(res)
            });
            break;
    }
}

function element_customizer(data, renderMovable){
    let type = data.type,
        name = data?.name, 
        value = data.item;

    switch (type){
        case "text":
            if($(".active_editor_target_element").attr("active_block_type") == "textual"){
                let transform_value = $(".active_editor_target_element").css("transform");
                $(".active_editor_target_element").remove();
                renderMovable(false)

                let block_to_render = `<div style="transform: ${transform_value}; width: 200px; height: inherit; font-size:20px" blocks_is="brick" active_block_type="text" class="editor_target_element active_editor_target_element">${value}</div>`;
                $(".editor_target_element_container").append(block_to_render);

                setTimeout(() => {
                    $(".active_editor_target_element").trigger("click");
                    renderMovable(true)
                }, 200);
            }else{
                if(['paypal','coffee','patreon'].includes(name)){
                    $(".active_editor_target_element .card_block_title").text(value);
                }else{
                    $(".active_editor_target_element").text(value);
                }
            }
            break;

        case 'attribute':
            if ($(".active_editor_target_element").attr("active_block_type") == "audio") {
                $(".active_editor_target_element audio").attr(name, value);
            }else {
                if(value.length > 0) {
                    if(["audio", "video", "audio"].includes($(".active_editor_target_element").attr("active_block_type"))) {
                        let video_height = Number(
                            $(".active_editor_target_element")
                            .css("height")
                            .replace(/px/g, "")
                        );
                        let video_width = Number($(".active_editor_target_element").css("width").replace(/px/g, ""));

                        if (!empty(parseVideo(value).type)) {
                            let video_element = createIframeVideo(value,video_width,video_height);
                            $(".active_editor_target_element").remove();
                            renderMovable(false)
                            $(".editor_target_element_container").append(video_element);
                        }else {
                            if ($(".active_editor_target_element").hasClass("isIframeVideo")) {
                                let video_element = createIframeVideo(value,video_width,video_height);
                                $(".active_editor_target_element").remove();
                                renderMovable(false)
                                $(".editor_target_element_container").append(video_element);
                            } else {
                                $(".active_editor_target_element").attr(name, value);
                            }
                        }
                    }else {
                        if($(".active_editor_target_element").attr("active_block_type") == "presenter" && name == "src") {
                            let video_height = Number(
                            $(".active_editor_target_element")
                                .css("height")
                                .replace(/px/g, "")
                            );
                            let video_width = Number(
                            $(".active_editor_target_element")
                                .css("width")
                                .replace(/px/g, "")
                            );

                            if(!empty(parseVideo(value).type)) {
                                let video_element = createIframeVideo(value,video_width,video_height);
                                $(".active_editor_target_element").remove();
                                renderMovable(false)
                                $(".editor_target_element_container").append(video_element);
                            }else {
                                if ($(".active_editor_target_element").hasClass("isIframeVideo")) {
                                    let video_element = createPresenterVideo(value,video_width,video_height);
                                    $(".active_editor_target_element").remove();
                                    renderMovable(false)
                                    $(".editor_target_element_container").append(video_element);
                                }else {
                                    $(".active_editor_target_element .card_block_cover video").attr(name, value);
                                }
                            }
                        }else {
                            let transform_value = $(".active_editor_target_element").css("transform");
                            let active_block_type = $(".active_editor_target_element").attr("active_block_type");
                            if ($(".active_editor_target_element")
                                    .prop("nodeName")
                                    .toLowerCase() == "div"
                                ) 
                            {
                                $(".active_editor_target_element").remove();
                                renderMovable(false)

                                block_to_render = `<img style="transform: ${transform_value}; width: 100px; height: inherit;" src="/templates/icons/archive.svg" blocks_is="brick" active_block_type="${active_block_type}" class="editor_target_element active_editor_target_element"/>`;
                                $(".editor_target_element_container").append(block_to_render);
                                setTimeout(() => {
                                    $(".active_editor_target_element").trigger("click");
                                    renderMovable(true);
                                }, 50);
                            }
                            renderMovable(false)
                            $(".active_editor_target_element").attr(name, value);

                            setTimeout(() => {
                                $(".active_editor_target_element").trigger("click");
                                renderMovable(true);
                            }, 50);
                        }
                    }
                }
            }
            break;

        case "tint":
            if (value == "transparent") {
                $(".active_editor_target_element")
                    .attr("tint-color", "")
                    .css("filter", "none");
            } else {
                $(".active_editor_target_element")
                    .attr("tint-color", value)
                    .css("filter", getFilter("#ffffff"));

                setTimeout(() => {
                    $(".active_editor_target_element")
                    .attr("tint-color", value)
                    .css("filter", getFilter(value));
                }, 100);
            }
            break;

        case "style":
            if(name == 'border-style' && value != 'none'){
                $(".active_editor_target_element").css('border', '2px');
                $('.border_customize_menu').show()
            }else if(name == 'border-style' && value == 'none'){
                $('.border_customize_menu').hide()
            }

            if(name == 'button-color'){
                $('.active_editor_target_element .engage_data_submit, .active_editor_target_element .social_media_handle').css('background', value)
            }

            if(name == 'filter' && value == 'blur(1px)'){
                $('.blur_level_controller').show()
            }

            if ($(".active_editor_target_element").children().prop("tagName") == "svg"){
                if (name == "border-color" || name == "color") {
                    $(".active_editor_target_element svg").css("stroke", value);
                } else {
                    $(".active_editor_target_element svg").css(name, value);
                }
            }else {
                if (name == "font-size") {
                    $(".textFitted").css("font-size", value);
                }
        
                if (name == "background-color" &&
                    $(".active_editor_target_element").attr("active_block_type") == "converse"
                ) {
                    $(".video_call_holder").css("background-color", value);
                    $(".message_send_btn").css("background", value);
                    $(".close_message_box svg").css("stroke", value);
                    $(".startVideoCallBtn").css("background", value);
                    $(".connecting_svg svg").css("stroke", value);
                    $(".caller_details_btn").css("background", value);
                }

                if ($(".active_editor_target_element").attr("blocks_is") != "card") {
                    if (
                        $(".active_editor_target_element").attr("active_block_type") !=
                        "board" &&
                        !empty($(".active_editor_target_element").attr("active_block_type"))
                    ){
                        $(".active_editor_target_element").css(name, value);
                    }else {
                        $("#editor-wrapper").css(name, value);
                    }
                }else {
                    $(".active_editor_target_element .card_block_cover").css(name, value);
                    if (name == "background-color" || name == "color") {
                        if (tinycolor(value).isLight()) {
                            $(".active_editor_target_element .card_block_button").css(
                                "background",
                                $(".active_editor_target_element .card_block_title").css(
                                "color"
                                )
                            );
                            $(".active_editor_target_element .card_block_button").css(
                                "color",
                                $(".active_editor_target_element .card_block_cover").css("background")
                            );
                          $(".active_editor_target_element .card_block_button img").css("filter",
                                getFilter(
                                    rgbToHex(
                                        $(".active_editor_target_element .card_block_cover").css(
                                        "background-color"
                                        ),
                                        false
                                    )
                                )
                          );
                        } else {
                            $(".active_editor_target_element .card_block_button").css("background","#ffffff");
                            if (
                                $(".active_editor_target_element .card_block_button").css(
                                "background-color"
                                ) ==
                                $(".active_editor_target_element .card_block_title").css(
                                "color"
                                )
                            ) {
                                $(".active_editor_target_element .card_block_button").css(
                                "color",
                                $(".active_editor_target_element .card_block_cover").css(
                                    "background-color"
                                )
                                );
                                $(".active_editor_target_element .card_block_button img").css(
                                "filter",
                                getFilter(
                                    rgbToHex(
                                    $(".active_editor_target_element .card_block_cover").css(
                                        "background-color"
                                    ),
                                    false
                                    )
                                )
                                );
                            } else {
                                $(".active_editor_target_element .card_block_button").css("color",
                                $(".active_editor_target_element .card_block_title").css("color"));
                                $(".active_editor_target_element .card_block_button img").css(
                                    "filter",
                                    getFilter(
                                        rgbToHex(
                                        $(".active_editor_target_element .card_block_title").css(
                                            "color"
                                        ),
                                        false
                                        )
                                    )
                                );
                            }
                        }
            
                        if ($(".active_editor_target_element").attr("active_block_type") == "soundcloud") {
                            if (
                                $(".active_editor_target_element .card_block_name").css("color") == "rgb(255, 255, 255)"
                            ) {
                                $(".active_editor_target_element .card_block_audio img").css(
                                "filter",
                                "none"
                                );
                                $(".active_editor_target_element .card_block_source svg")
                                .css("stroke", "#ffffff")
                                .css("fill", "#ffffff");
                            }else {
                                $(".active_editor_target_element .card_block_audio img").css("filter",
                                    getFilter(
                                        rgbToHex(
                                            $(".active_editor_target_element .card_block_name").css("color"),
                                            false
                                        )
                                    )
                                );
                                $(".active_editor_target_element .card_block_source svg")
                                .css(
                                    "stroke",
                                    $(".active_editor_target_element .card_block_name").css(
                                    "color"
                                    )
                                )
                                .css(
                                    "fill",
                                    $(".active_editor_target_element .card_block_name").css(
                                    "color"
                                    )
                                );
                            }
                        }
                    }
                }
            }

            if(data.hasOwnProperty('dropShadow') && !data.dropShadow){
                $(".active_editor_target_element").css('filter', '');
            }
            break;
        
        case "html":
            let transform_value = $(".active_editor_target_element").css("transform");
            let active_block_type = $(".active_editor_target_element").attr(
                "active_block_type"
            );
            if (name == "svg") {
                if (
                $(".active_editor_target_element").prop("nodeName").toLowerCase() ==
                "img"
                ) {
                $(".active_editor_target_element").remove();
                block_to_render = `<div style="transform: ${transform_value}; width: 100px; height: inherit;" blocks_is="brick" active_block_type="${active_block_type}" class="editor_target_element active_editor_target_element"></div>`;
                $(".editor_target_element_container").append(block_to_render);
                setTimeout(() => {
                    $(".active_editor_target_element").trigger("click");
                    re_renderMoveable("customizer", true);
                }, 50);
                }
                $(".active_editor_target_element").html(value);
                $(".active_editor_target_element svg").css({
                width: "inherit",
                height: "inherit",
                });
            } else {
                $(".active_editor_target_element").html(value);
            }
            break;

        case "property":
            if(value == "true" || value){
                if ($(".active_editor_target_element").attr("active_block_type") == "audio") {
                    $(".active_editor_target_element audio")
                        .attr(name, true)
                        .prop(name, true);
                }else {
                    if (
                        $(".active_editor_target_element").attr("blocks_is") != "card" &&
                        $(".active_editor_target_element").attr("blocks_is") != "engage"
                    ) {
                        $(".active_editor_target_element")
                        .attr(name, true)
                        .prop(name, true);
                    } else {
                        $(".active_editor_target_element .card_block_cover video")
                        .attr(name, true)
                        .prop(name, true);
                        $(".active_editor_target_element .card_block_cover audio")
                        .attr(name, true)
                        .prop(name, true);
                    }
                }
            }else {
                if ($(".active_editor_target_element").attr("active_block_type") == "audio") {
                    $(".active_editor_target_element audio")
                        .removeAttr(name)
                        .prop(name, false);
                }else {
                    if (
                        $(".active_editor_target_element").attr("blocks_is") != "card" &&
                        $(".active_editor_target_element").attr("blocks_is") != "engage"
                    ) {
                        $(".active_editor_target_element")
                        .removeAttr(name)
                        .prop(name, false);
                    } else {
                        $(".active_editor_target_element .card_block_cover video")
                        .removeAttr(name)
                        .prop(name, false);
                        $(".active_editor_target_element .card_block_cover audio")
                        .removeAttr(name)
                        .prop(name, false);
                    }
                }
            }
            break;

        case "javascript":
            switch (name){
                case "remove_background":
                    if (value == "true") {
                    } else {
                    }
                    break;
                case "href":
                    if (value.replace(/\s/g, "").length > 0) {
                        let url = "https://" + value.replace(/^.*:\/\//i, "");
                        if (validURL(url)) {
                            $(".active_editor_target_element").attr(
                                "onclick",
                                `window.open('${url}', '_blank'); return false;`
                            );
                            $(".active_editor_target_element").attr("sequence", url);
                            $(".active_editor_target_element").attr("sequence_type", "link");
                        } else {
                            statusAlert("Uh uh! url you entered is invalid, check and correct it.","error");
                        }
                    } else {
                        $(".active_editor_target_element").removeAttr("onclick");
                        $(".active_editor_target_element").removeAttr("sequence");
                        $(".active_editor_target_element").removeAttr("sequence_type");
                    }
                    break;
                case "sequence":
                    if (value.replace(/\s/g, "").length > 0) {
                        url = `../render/${value}?track=true`;

                        $(".active_editor_target_element").attr(
                        "onclick",
                        `window.open('${url}', '_self'); return false;`
                        );
                        $(".active_editor_target_element").attr("sequence", value);
                        $(".active_editor_target_element").attr(
                        "sequence_type",
                        "sequence"
                        );
                    } else {
                        $(".active_editor_target_element").removeAttr("onclick");
                        $(".active_editor_target_element").removeAttr("sequence");
                        $(".active_editor_target_element").removeAttr("sequence_type");
                    }
                    break;
                case "animation":
                    addAnimation(".active_editor_target_element", 0, value);
                    break;
                case "replay_animation":
                    if (
                        $(".active_editor_target_element").attr("active_block_type") ==
                        "board"
                    ) {
                        loopAnimation();
                    } else {
                        $(".active_editor_target_element").each(function (index, element) {
                        let node = document.querySelectorAll(
                            ".active_editor_target_element"
                        )[index];
                        let animationName = node.getAttribute("animation");
                        empty(animationName) === false
                            ? addAnimation(
                                ".active_editor_target_element",
                                index,
                                animationName
                            )
                            : statusAlert(
                                "Uh uh! no animation assigned to selected editor element yet.",
                                "error"
                            );
                        });
                    }
                    break;
                case "zoom":
                    let zoom_level = Number(value) / 100;
                    let scale_factor = Math.abs(
                        parseInt(Number(value)) -
                        parseInt(
                            Number(
                            empty(
                                $("#editor-wrapper")
                                .css("transform")
                                .match(/-?[\d\.]+/g)
                            )
                                ? 1
                                : Number(
                                    $("#editor-wrapper")
                                    .css("transform")
                                    .match(/-?[\d\.]+/g)[3]
                                )
                            ) * 100
                        )
                    );
                    $("#editor-wrapper").css("transform", `scale(${zoom_level})`);
                    $(".editor_target_element_container .editor_target_element").each(
                        function (i, editableElements) {
                            let transform_array = $(editableElements).css("transform").match(/-?[\d\.]+/g);
                            if (empty(transform_array)) {
                                $(editableElements).css("transform", `scale(${zoom_level})`);
                            } else {
                                if (empty($(editableElements).attr("transformation")) === false) {
                                    let real_translate_values = $(editableElements)
                                        .attr("transformation")
                                        .match(/-?[\d\.]+/g)
                                        .splice(-2);
                                    let translate_x =
                                        Number(real_translate_values[0]) +
                                        Number(real_translate_values[0]) * (scale_factor / 100);
                                    let translate_y =
                                        Number(real_translate_values[1]) +
                                        Number(real_translate_values[1]) * (scale_factor / 100);
                                    let new_transform = `matrix(${zoom_level}, 0, 0, ${zoom_level}, 0, 0) translate(${translate_x}px, ${translate_y}px)`;
                                    $(editableElements).css("transform", new_transform);
                                } else {
                                    $(editableElements).css("transform", `scale(${zoom_level})`);
                                }
                            }
                        }
                    );
                    break;
                case "choose_redirect_flow":
                    if (value.replace(/\s/g, "").length > 0) {
                        url = `/render/${value}?track=true`;
                        $(".active_editor_target_element").attr("sequence", value);
                        $(".active_editor_target_element").attr("sequence_url", url);
                    }else {
                        $(".active_editor_target_element").removeAttr("sequence");
                        $(".active_editor_target_element").removeAttr("sequence_url");
                    }
                    break;
                case "delete":
                    if (
                        $(".active_editor_target_element").attr("active_block_type") !=
                        "board"
                    ) {
                        if ($(".active_editor_target_element").length > 0) {
                        $(".active_editor_target_element").remove();
                        // if($(".editor_target_element_container .editor_target_element").length > 0){
                        //     $(".editor_target_element_container .editor_target_element:last-child").trigger("click")
                        // }else{
                        $(".options_menu_controller").trigger("click");
                        // }
                        }
                    }
                    break;
                case "duplicate":
                    let translate_values = empty(
                        $(".active_editor_target_element").attr("transformation")
                    )
                        ? [0, 0]
                        : $(".active_editor_target_element")
                            .attr("transformation")
                            .match(/-?[\d\.]+/g)
                            .splice(-2);
                    let cloned_element_to_render = $(".active_editor_target_element")
                        .clone()
                        .css(
                        "transform",
                        `translate(${Number(translate_values[0]) + 20}px, ${
                            Number(translate_values[1]) - 20
                        }px)`
                        );
                    $(".editor_target_element").removeClass(
                        "active_editor_target_element"
                    );
                    $(".editor_target_element_container").append(
                        cloned_element_to_render
                    );
                    break;
                case "bring_to_front":
                    let bring_to_front_index = Number(
                        $(".active_editor_target_element").css("z-index")
                    );
                    $(".active_editor_target_element").css(
                        "z-index",
                        ++bring_to_front_index
                    );
                    break;
                case "send_to_back":
                    let send_to_back_index = Number(
                        $(".active_editor_target_element").css("z-index")
                    );
                    $(".active_editor_target_element").css(
                        "z-index",
                        --send_to_back_index
                    );
                    break;
                case "preview":
                    $(".moveable-control-box").hide();
                    if ($(".options_menu aside").css("display") != "none") {
                        $(".options_menu_controller").trigger("click");
                    }
                    if ($(".blocks_menu aside").css("display") != "none") {
                        $(".blocks_menu_controller").trigger("click");
                    }
                    setTimeout(() => {
                        loopAnimation();
                    }, 200);
                    break;

            }
            break;

        case "header-title":
            $('.active_editor_target_element .card_block_title').text(value)
            break;
        case "engage-contactus":
            $(`.active_editor_target_element [data_name='${name}']`).val(value)
            break;
        case "engage-social-link":
            $(`[data_name='${name}']`).attr('onclick', `window.open('${value}', '_blank'`)
            break;
        case "engage-conversation":
            if(name == 'phone_call'){
                $('.active_editor_target_element [data_name=phone_call_recipient]').val(value)
            }else if(name == 'sms'){
                $('.active_editor_target_element [data_name=sms_recipient]').val(value)
            }else if(name == 'video'){
                $('.active_editor_target_element [data_name=video_call_channel]').val(value)
            }else if(name == 'telegram'){
                $('.active_editor_target_element [data_name=telegram_recipient]').val(value)
            }else if(name == 'whatsapp'){
                $('.active_editor_target_element [data_name=recipient_type]').val(data.current)
                $('.active_editor_target_element [data_name=whatsapp_recipient]').val(value)
            }
            break;
        case "engage-chat":
            $('.active_editor_target_element').attr('data_name', 'click_to_chat')
            $('.active_editor_target_element').attr('active_chat_platform', value)
            $('.active_editor_target_element').addClass('engage_click_to_chat')
            break;
        case "engage-form":
            if(name == 'submit')
                $('.active_editor_target_element [data_name=redirect_link]').val(value)
            break;
        case "card-amazon":
        case "card-shopify":
            if(name == 'product_photo')
                $('.active_editor_target_element .card_block_video img').attr('src', value)
            else if(name == 'product_name')
                $('.active_editor_target_element .card_block_name').text(ucwords(value))
            else if(name == 'product_price')
                $('.active_editor_target_element .card_block_username').text('$'+value)
            else if(name == 'product_label')
                value.length < 1 
                ? $('.active_editor_target_element .card_block_ticker').hide() 
                : $('.active_editor_target_element .card_block_ticker').show().text(value)
            break;

        default:
            $(".active_editor_target_element").css(name, value);
            break;
    }
    if(name != "animation") {
        renderMovable(false)

        setTimeout(() => {
            $(".active_editor_target_element").trigger("click");
            renderMovable(true)
        }, 100);
    }
}

function addAnimation(selector, index, animation){
    new Promise((resolve, reject) => {
        setTimeout(() => {
            $(".moveable-control-box").hide();
        }, 10);
        let node = document.querySelectorAll(selector)[index];
        // let node = selector
        $(node).wrap('<div class="editor_element_wrapper"></div>');
        const animationName = `animate__${animation}`;
        $(node).parent().addClass(`animate__animated`);
        $(node).parent().addClass(animationName);
        $(node).parent().css('animation-name', animation);
        $(node).parent().css('animation-duration', '3s');
        // node.css('animation-name', animation);
        
        function handleAnimationEnd(event) {
            event.stopPropagation();
            $(node).parent().removeClass(`animate__animated`);
            $(node).parent().removeClass(animationName);
            node.setAttribute("animation", animation);
            $(node).unwrap();
            resolve("Animation end");
        }
        $(node).parent().on("animationend", handleAnimationEnd);
    });
}

let videoFitting = (status, renderMovable) => {
    renderMovable(false)
    if($(".active_editor_target_element").attr("active_block_type") == "presenter"){
      if (status == true) {
        $(".active_editor_target_element .card_block_cover video").attr(
          "fit",
          true
        );
        $(
          ".active_editor_target_element #presenter_block_cover, #editor-wrapper"
        ).css("height", "620px");
        $(".active_editor_target_element .card_block_video video").css(
          "object-fit",
          "cover"
        );
      } else {
        $(".active_editor_target_element .card_block_cover video").removeAttr(
          "fit"
        );
        $(
          ".active_editor_target_element #presenter_block_cover, #editor-wrapper"
        ).css("height", "204px");
        $(".active_editor_target_element .card_block_video video").css(
          "object-fit",
          "contain"
        );
      }
    }else {
        var editor_height = Number($("#editor-wrapper").css("height").replace("px", ""));
        var editor_width = Number($("#editor-wrapper").css("width").replace("px", ""));
        if(status == true){
            $("video.active_editor_target_element").attr("fittedVideo", true);
            $("video.active_editor_target_element").attr("fit", true);
            $("video.active_editor_target_element").css("height", `${editor_height}px`);
            $("video.active_editor_target_element").css("width", `${editor_width}px`);
            $("video.active_editor_target_element").css("object-fit", "cover");
        }else{
            $("video.active_editor_target_element").removeAttr("fittedVideo");
            $("video.active_editor_target_element").removeAttr("fit");
            $("video.active_editor_target_element").css("height", "auto");
            $("video.active_editor_target_element").css("width", "250px");
            $("video.active_editor_target_element").css("object-fit", "contain");
        }
    }
    renderMovable(true);
};

// ENGAGE INPUT FIELD VISIBILITY
let engage_data_visibility = (state, data_name, renderMovable) => {
    if (state) {
      $(".active_editor_target_element [data_name='" + data_name + "']").show();
    } else {
      $(".active_editor_target_element [data_name='" + data_name + "']").hide();
    }
    renderMovable(false)
    setTimeout(() => {
        renderMovable(true)
    }, 10);
};

// ENGAGE SURVEY ANSWER SETTING
let set_survey_answers = (index, answer) => {
    if (answer.length < 1) {
        $(".active_editor_target_element .answer_single:eq(" + index + ")").hide();
    } else {
        $(".active_editor_target_element .answer_single:eq(" + index + ")").show();
        $(".active_editor_target_element .answer_text:eq(" + index + ")").text(
            answer
        );
    }
    setTimeout(() => {
        // $(".answer_single:visible").each(function (i, element) {
    
        //   $(".answer_badge").text(answer_tags[i]);
        // });
    
        $(".answer_single:visible").each(function (i, element) {
            $(`.answer_badge:eq(${i})`).text(answer_tags[i]);
        });
        setTimeout(() => {
            re_renderMoveable();
        }, 100);
    }, 10);
};

let set_survey_answers_2 = (index, answer) => {
    $('.answer_text').each(function(i,e){
        if(index === i)
            $(this).text(answer)
    })
}

// SET LIST BULLETIN
let set_list_bulletin = (val) => {
    if(val !== ''){
        answer_tags = answer_tags_array[Number(val)];
        $(".answer_single:visible").each(function (i, element) {
            $(`.answer_badge:eq(${i})`).text(answer_tags[i]);
        });
    }
}

$('body').on('keyup','.survey_answer_1', function(){
    set_survey_answers(0, $(this).val())
})
$('body').on('keyup','.survey_answer_2', function(){
    set_survey_answers(1, $(this).val())
})
$('body').on('keyup','.survey_answer_3', function(){
    set_survey_answers(2, $(this).val())
})
$('body').on('keyup','.survey_answer_4', function(){
    set_survey_answers(3, $(this).val())
})

let set_manual_zoom_level = (operation) => {
    let scale_value = empty(
      $("#editor-wrapper")
        .css("transform")
        .match(/-?[\d\.]+/g)
    )
      ? 1
      : Number(
          $("#editor-wrapper")
            .css("transform")
            .match(/-?[\d\.]+/g)[3]
        );
        
    let zoom_value = parseInt(
      operation == "minus" ? scale_value * 100 - 10 : scale_value * 100 + 10
    );
    
    $("#manual_zoom_value").val(zoom_value).text(`${zoom_value}%`);
    $(".editor_zoom_level").val(zoom_value).trigger("change");
};

// LOOP ANIMATED OBJECTS
async function loopAnimation() {
    for (var i = 0; i < $(".editor_target_element[animation]").length; i++) {
      let node = document.querySelectorAll(".editor_target_element[animation]")[
        i
      ];
      let animationName = node.getAttribute("animation");
      empty(animationName) === false
        ? addAnimation(".editor_target_element[animation]", i, animationName)
        : "";
      await timer(100);
    }
}

function getFilter(hexColor) {
    var hardcoded_filter = {
      "#ffffff":
        "invert(100%) sepia(100%) saturate(2%) hue-rotate(319deg) brightness(150%) contrast(150%)",
      "#000000":
        "invert(0%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(0%) contrast(100%)",
    };
    const rgb = hexToRgb(hexColor);
    const color = new Color(rgb[0], rgb[1], rgb[2]);
    const solver = new Solver(color);
    const result = solver.solve();
    return empty(hardcoded_filter[hexColor])
      ? result.filter
      : hardcoded_filter[hexColor];
}

function hexToRgb(hex) {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, (m, r, g, b) => {
      return r + r + g + g + b + b;
    });
  
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? [
          parseInt(result[1], 16),
          parseInt(result[2], 16),
          parseInt(result[3], 16),
        ]
      : null;
}

function rgbToHex(rgba, show_transparency) {
    if (empty(rgba)) {
      return "#2c313f";
    } else {
      var inParts =
        show_transparency === false &&
        rgba.substring(rgba.indexOf("(")).split(",").length > 3
          ? rgba.substring(rgba.indexOf("(")).split(",").slice(0, -1)
          : rgba.substring(rgba.indexOf("(")).split(",");
      var r = parseInt(trim(inParts[0].substring(1)), 10);
      var g = parseInt(trim(inParts[1]), 10);
      var b = parseInt(trim(inParts[2]), 10);
      if (inParts.length > 3) {
        var a = parseFloat(
          trim(inParts[3].substring(0, inParts[3].length - 1))
        ).toFixed(2);
        var outParts = [
          r.toString(16),
          g.toString(16),
          b.toString(16),
          Math.round(a * 255)
            .toString(16)
            .substring(0, 2),
        ];
      } else {
        var outParts = [r.toString(16), g.toString(16), b.toString(16)];
      }
      outParts.forEach(function (part, i) {
        if (part.length === 1) {
          outParts[i] = "0" + part;
        }
      });
      return "#" + outParts.join("");
    }
}

// CONVERT COLOR TO CSS FILTER
class Color {
    constructor(r, g, b) {
      this.set(r, g, b);
    }
  
    toString() {
      return `rgb(${Math.round(this.r)}, ${Math.round(this.g)}, ${Math.round(
        this.b
      )})`;
    }
  
    set(r, g, b) {
      this.r = this.clamp(r);
      this.g = this.clamp(g);
      this.b = this.clamp(b);
    }
  
    hueRotate(angle = 0) {
      angle = (angle / 180) * Math.PI;
      const sin = Math.sin(angle);
      const cos = Math.cos(angle);
  
      this.multiply([
        0.213 + cos * 0.787 - sin * 0.213,
        0.715 - cos * 0.715 - sin * 0.715,
        0.072 - cos * 0.072 + sin * 0.928,
        0.213 - cos * 0.213 + sin * 0.143,
        0.715 + cos * 0.285 + sin * 0.14,
        0.072 - cos * 0.072 - sin * 0.283,
        0.213 - cos * 0.213 - sin * 0.787,
        0.715 - cos * 0.715 + sin * 0.715,
        0.072 + cos * 0.928 + sin * 0.072,
      ]);
    }
  
    grayscale(value = 1) {
      this.multiply([
        0.2126 + 0.7874 * (1 - value),
        0.7152 - 0.7152 * (1 - value),
        0.0722 - 0.0722 * (1 - value),
        0.2126 - 0.2126 * (1 - value),
        0.7152 + 0.2848 * (1 - value),
        0.0722 - 0.0722 * (1 - value),
        0.2126 - 0.2126 * (1 - value),
        0.7152 - 0.7152 * (1 - value),
        0.0722 + 0.9278 * (1 - value),
      ]);
    }
  
    sepia(value = 1) {
      this.multiply([
        0.393 + 0.607 * (1 - value),
        0.769 - 0.769 * (1 - value),
        0.189 - 0.189 * (1 - value),
        0.349 - 0.349 * (1 - value),
        0.686 + 0.314 * (1 - value),
        0.168 - 0.168 * (1 - value),
        0.272 - 0.272 * (1 - value),
        0.534 - 0.534 * (1 - value),
        0.131 + 0.869 * (1 - value),
      ]);
    }
  
    saturate(value = 1) {
      this.multiply([
        0.213 + 0.787 * value,
        0.715 - 0.715 * value,
        0.072 - 0.072 * value,
        0.213 - 0.213 * value,
        0.715 + 0.285 * value,
        0.072 - 0.072 * value,
        0.213 - 0.213 * value,
        0.715 - 0.715 * value,
        0.072 + 0.928 * value,
      ]);
    }
  
    multiply(matrix) {
      const newR = this.clamp(
        this.r * matrix[0] + this.g * matrix[1] + this.b * matrix[2]
      );
      const newG = this.clamp(
        this.r * matrix[3] + this.g * matrix[4] + this.b * matrix[5]
      );
      const newB = this.clamp(
        this.r * matrix[6] + this.g * matrix[7] + this.b * matrix[8]
      );
      this.r = newR;
      this.g = newG;
      this.b = newB;
    }
  
    brightness(value = 1) {
      this.linear(value);
    }
    contrast(value = 1) {
      this.linear(value, -(0.5 * value) + 0.5);
    }
  
    linear(slope = 1, intercept = 0) {
      this.r = this.clamp(this.r * slope + intercept * 255);
      this.g = this.clamp(this.g * slope + intercept * 255);
      this.b = this.clamp(this.b * slope + intercept * 255);
    }
  
    invert(value = 1) {
      this.r = this.clamp((value + (this.r / 255) * (1 - 2 * value)) * 255);
      this.g = this.clamp((value + (this.g / 255) * (1 - 2 * value)) * 255);
      this.b = this.clamp((value + (this.b / 255) * (1 - 2 * value)) * 255);
    }
  
    hsl() {
      // Code taken from https://stackoverflow.com/a/9493060/2688027, licensed under CC BY-SA.
      const r = this.r / 255;
      const g = this.g / 255;
      const b = this.b / 255;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      let h,
        s,
        l = (max + min) / 2;
  
      if (max === min) {
        h = s = 0;
      } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
          case r:
            h = (g - b) / d + (g < b ? 6 : 0);
            break;
  
          case g:
            h = (b - r) / d + 2;
            break;
  
          case b:
            h = (r - g) / d + 4;
            break;
        }
        h /= 6;
      }
  
      return {
        h: h * 100,
        s: s * 100,
        l: l * 100,
      };
    }
  
    clamp(value) {
      if (value > 255) {
        value = 255;
      } else if (value < 0) {
        value = 0;
      }
      return value;
    }
}

class Solver {
    constructor(target, baseColor) {
      this.target = target;
      this.targetHSL = target.hsl();
      this.reusedColor = new Color(0, 0, 0);
    }
  
    solve() {
      const result = this.solveNarrow(this.solveWide());
      return {
        values: result.values,
        loss: result.loss,
        filter: this.css(result.values),
      };
    }
  
    solveWide() {
      const A = 5;
      const c = 15;
      const a = [60, 180, 18000, 600, 1.2, 1.2];
  
      let best = { loss: Infinity };
      for (let i = 0; best.loss > 25 && i < 3; i++) {
        const initial = [50, 20, 3750, 50, 100, 100];
        const result = this.spsa(A, a, c, initial, 1000);
        if (result.loss < best.loss) {
          best = result;
        }
      }
      return best;
    }
  
    solveNarrow(wide) {
      const A = wide.loss;
      const c = 2;
      const A1 = A + 1;
      const a = [0.25 * A1, 0.25 * A1, A1, 0.25 * A1, 0.2 * A1, 0.2 * A1];
      return this.spsa(A, a, c, wide.values, 500);
    }
  
    spsa(A, a, c, values, iters) {
      const alpha = 1;
      const gamma = 0.16666666666666666;
  
      let best = null;
      let bestLoss = Infinity;
      const deltas = new Array(6);
      const highArgs = new Array(6);
      const lowArgs = new Array(6);
  
      for (let k = 0; k < iters; k++) {
        const ck = c / Math.pow(k + 1, gamma);
        for (let i = 0; i < 6; i++) {
          deltas[i] = Math.random() > 0.5 ? 1 : -1;
          highArgs[i] = values[i] + ck * deltas[i];
          lowArgs[i] = values[i] - ck * deltas[i];
        }
  
        const lossDiff = this.loss(highArgs) - this.loss(lowArgs);
        for (let i = 0; i < 6; i++) {
          const g = (lossDiff / (2 * ck)) * deltas[i];
          const ak = a[i] / Math.pow(A + k + 1, alpha);
          values[i] = fix(values[i] - ak * g, i);
        }
  
        const loss = this.loss(values);
        if (loss < bestLoss) {
          best = values.slice(0);
          bestLoss = loss;
        }
      }
      return { values: best, loss: bestLoss };
  
      function fix(value, idx) {
        let max = 100;
        if (idx === 2 /* saturate */) {
          max = 7500;
        } else if (idx === 4 /* brightness */ || idx === 5 /* contrast */) {
          max = 200;
        }
  
        if (idx === 3 /* hue-rotate */) {
          if (value > max) {
            value %= max;
          } else if (value < 0) {
            value = max + (value % max);
          }
        } else if (value < 0) {
          value = 0;
        } else if (value > max) {
          value = max;
        }
        return value;
      }
    }
  
    loss(filters) {
      // Argument is array of percentages.
      const color = this.reusedColor;
      color.set(0, 0, 0);
  
      color.invert(filters[0] / 100);
      color.sepia(filters[1] / 100);
      color.saturate(filters[2] / 100);
      color.hueRotate(filters[3] * 3.6);
      color.brightness(filters[4] / 100);
      color.contrast(filters[5] / 100);
  
      const colorHSL = color.hsl();
      return (
        Math.abs(color.r - this.target.r) +
        Math.abs(color.g - this.target.g) +
        Math.abs(color.b - this.target.b) +
        Math.abs(colorHSL.h - this.targetHSL.h) +
        Math.abs(colorHSL.s - this.targetHSL.s) +
        Math.abs(colorHSL.l - this.targetHSL.l)
      );
    }
  
    css(filters) {
      function fmt(idx, multiplier = 1) {
        return Math.round(filters[idx] * multiplier);
      }
      return `invert(${fmt(0)}%) sepia(${fmt(1)}%) saturate(${fmt(
        2
      )}%) hue-rotate(${fmt(3, 3.6)}deg) brightness(${fmt(4)}%) contrast(${fmt(
        5
      )}%)`;
    }
}

function empty(mixedVar) {
    var undef;
    var key;
    var i;
    var len;
    var emptyValues = [undef, null, false, 0, "", "0"];
  
    for (i = 0, len = emptyValues.length; i < len; i++) {
      if (mixedVar === emptyValues[i]) {
        return true;
      }
    }
  
    if (typeof mixedVar === "object") {
      for (key in mixedVar) {
        if (mixedVar.hasOwnProperty(key)) {
          return false;
        }
      }
      return true;
    }
  
    return false;
}

function statusAlert(message, type){
    if(type == 'error'){
        notify.notifyError(message)
        return;
    }
}

// VALIDATE PHONE
function validatePhone(phone) {
    phone = typeof phone != "undefined" ? phone.toString() : "";
    if (
        phone.length < 10 ||
        Number.isNaN(phone) == true ||
        phone.substring(0, 1) != "+" ||
        phone.substring(0, 3) == "000" ||
        phone.length > 16
    ) {
        return false;
    } else {
        var phone_regex = new RegExp(/^[+]?[\s./0-9]*[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/g);
        if (!phone_regex.test(phone)) {
            return false;
        } else {
            return true;
        }
    }
}

function validateEmail(email) {
  var re =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
}

// VALIDATE URL
function validURL(str) {
    var pattern = new RegExp(
        "^(https?:\\/\\/)?" + // protocol
        "((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|" + // domain name
        "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR ip (v4) address
        "(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*" + // port and path
        "(\\?[;&a-z\\d%_.~+=-]*)?" + // query string
        "(\\#[-a-z\\d_]*)?$",
        "i"
    ); // fragment locator
  return !!pattern.test(str);
}

function createIframeVideo(url, width, height) {
    // Returns an iframe of the video with the specified URL.
    var videoObj = parseVideo(url);
    var iframe_src;
    if (videoObj.type == "youtube") {
        iframe_src = "//www.youtube.com/embed/" + videoObj.id;
    } else if (videoObj.type == "vimeo") {
        iframe_src = "//player.vimeo.com/video/" + videoObj.id;
    } else if (videoObj.type == "dailymotion") {
        iframe_src = "//www.dailymotion.com/embed/video/" + videoObj.id;
    }
    return $(`<div style="width: ${width}px; height: ${height}px" blocks_is="brick" active_block_type="video" class="isIframeVideo editor_target_element active_editor_target_element">
          <iframe frameborder="0" style="width: 100%; height: 100%" src="${iframe_src}"></iframe>
      </div>`);
}

function createNormalVideo(url, width, height) {
    return $(
        `<video preload="metadata" playsinline="" autoplay="" loop="" style="background: var(--main_bg_color); object-fit: contain; width: ${width}px; height: ${height};" src="${url}" blocks_is="brick" active_block_type="video" class="editor_target_element active_editor_target_element"></video>`
    );
}

function createPresenterVideo(url, width, height) {
    return $(`<div blocks_is="engage" active_block_type="presenter" class="editor_target_element active_editor_target_element">
        <div class="card_block_cover" id="presenter_block_cover" style="background: transparent; color: #2c313f; padding: 0px; width: 360px; height: 620px; border-radius: 3px;">
            <div class="card_block_video" style="height: 100%; border-radius: inherit;">
                <video preload="metadata" playsinline="" id="presenter_video" autoplay="" fit="true" disablepictureinpicture="" controlslist="nodownload nofullscreen" loop="" src="${url}"></video>
            </div>
        </div>
        <div class="presenter_video_player_btn">
            <svg style="width: 45px; height: auto" xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-player-play" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                <path d="M7 4v16l13 -8z"></path>
            </svg>
        </div>
    </div>`);
}

function parseVideo(url) {
    url.match(
      /(http:|https:|)\/\/(embed.|www.)?(vimeo\.com|youtu(be\.com|\.be|be\.googleapis\.com)|dailymotion.com)\/(video\/|embed\/|watch\?v=|v\/)?([A-Za-z0-9._%-]*)(\&\S+)?/
    );
  
    if (RegExp.$3.indexOf("youtu") > -1) {
        var type = "youtube";
    } else if (RegExp.$3.indexOf("vimeo") > -1) {
        var type = "vimeo";
    } else if (RegExp.$3.indexOf("dailymotion") > -1) {
        var type = "dailymotion";
    }
  
    return {
        type: type,
        id: RegExp.$6,
    };
}

// CONVERT NUMBER TO SECONDS AND MINUTES
let convert_to_duration = (num) => {
    num = Number(num);
    var minutes = Math.floor(num / 60);
    var seconds = Math.floor(num % 60) > 0 ? Math.floor(num % 60) : 1;
    return minutes + ":" + seconds;
};
  
  // AUDIO RESULT CONTROLLER
let audioResultController = (id) => {
    let audio_tag = $("#audio_" + id)[0];
    if (audio_tag.paused) {
        $(".audio_result_item").trigger("pause").prop("currentTime", 0);
        // $(".audio_control_btns svg").html(
        //     `<path stroke="none" d="M0 0h24v24H0z" fill="none"/> <path d="M7 4v16l13 -8z" />`
        // );

        audio_tag.play();
        // $(`.audio_control_btn_${id} svg`).html(
        //     `<path stroke="none" d="M0 0h24v24H0z" fill="none"/> <rect x="6" y="5" width="4" height="14" rx="1" /> <rect x="14" y="5" width="4" height="14" rx="1" />`
        // );
        $('.play-icon-'+id).toggleClass('hidden')
        $('.pause-icon-'+id).toggleClass('hidden')

        $(audio_tag).on("ended", function () {
            $(this).trigger("pause").prop("currentTime", 0);
            // $(`.audio_control_btn_${id} svg`).html(
            //   `<path stroke="none" d="M0 0h24v24H0z" fill="none"/> <path d="M7 4v16l13 -8z" />`
            // );
            $('.play-icon-'+id).toggleClass('hidden')
            $('.pause-icon-'+id).toggleClass('hidden')
        });
    } else {
        audio_tag.pause();
        // $(`.audio_control_btn_${id} svg`).html(
        //     `<path stroke="none" d="M0 0h24v24H0z" fill="none"/> <path d="M7 4v16l13 -8z" />`
        // );
        $('.play-icon-'+id).toggleClass('hidden')
        $('.pause-icon-'+id).toggleClass('hidden')
    }
};

function ucwords(str) {
    return (str + "").replace(/^(.)|\s+(.)/g, function ($1) {
      return $1.toUpperCase();
    });
}

function ucfirst(str) {
    str += "";
    var f = str.charAt(0).toUpperCase();
    return f + str.substr(1);
}

// UNSPLASH
let UNSPLASH_PAGINATION = 0;
let get_unsplash_data = (keyword, limit, page) => {
    let url = `https://api.unsplash.com/search/photos?client_id=${helper.unsplash.access}&page=${page}&query=${keyword}&per_page=${limit}`;
    $.get(url, function (data) {
        $(".unsplash_div").show();

        if($('.unsplash_btn_icon').hasClass('hidden'))
            $('.unsplash_btn_icon').removeClass('hidden');

        if(!$('.unsplash_loader_icon').hasClass('hidden'))
            $('.unsplash_loader_icon').addClass('hidden');

        if($('.unsplash_show_more_btn_icon').hasClass('hidden'))
            $('.unsplash_show_more_btn_icon').removeClass('hidden');

        if(!$('.unsplash_show_more_loader_icon').hasClass('hidden'))
            $('.unsplash_show_more_loader_icon').addClass('hidden');

        data.results.forEach((item) => {
            let result_div = `<div data-type="image" data-asset-item="${item.urls.raw}" class="figure_searched_assets unsplashed_asset" alt="${item.alt_description}">
                    <img src="${item.urls.raw}">
                </div>`;
            $(".unsplash_result_holder").append(result_div);
        });
    }).fail(function (e) {
        if($('.unsplash_btn_icon').hasClass('hidden'))
            $('.unsplash_btn_icon').removeClass('hidden');

        if($('.unsplash_loader_icon').hasClass('hidden'))
            $('.unsplash_loader_icon').removeClass('hidden');

        if($('.unsplash_show_more_btn_icon').hasClass('hidden'))
            $('.unsplash_show_more_btn_icon').removeClass('hidden');

        if($('.unsplash_show_more_loader_icon').hasClass('hidden'))
            $('.unsplash_show_more_loader_icon').removeClass('hidden');

        statusAlert("Error fetching searched content. Please try again.", "error");
    });
};

$("body").on("click touch touchstart",".unsplash_form_btn", function () {
    $(".result_div").hide();
    $(".result_holder").html("");
    let keyword = $(".unsplash_form_input").val();

    if (empty(keyword) == false) {
        $(".unsplash_result_holder").html("");
        $('.unsplash_btn_icon').addClass('hidden')
        $('.unsplash_loader_icon').removeClass('hidden')
        UNSPLASH_PAGINATION = 1;
        get_unsplash_data(keyword, 6, UNSPLASH_PAGINATION);
    } else {
        statusAlert("Search keyword can't be empty, check and try again.", "error");
    }
});

$('body').on('click','.unsplashed_asset',function(){
    use_this_asset({
        type: $(this).data('type'),
        item: $(this).data('asset-item')
    }, (res) => {})
})

$("body").on("click touch touchstart",".unsplash_show_more_btn", function () {
    $('.unsplash_show_more_btn_icon').addClass('hidden')
    $('.unsplash_show_more_loader_icon').removeClass('hidden')

    let keyword = $(".unsplash_form_input").val();
    get_unsplash_data(keyword, 10, ++UNSPLASH_PAGINATION);
});

// PEXELS
let PEXELS_PAGINATION = 0;
let get_pexels_data = (keyword, limit, page) => {
    let url = `https://api.pexels.com/videos/search?page=${page}&query=${keyword}&per_page=${limit}`;
  
    $.ajaxSetup({
        headers: {
            Authorization: `${helper.pexels.key}`,
        },
    });
    $.get(url, function (data) {
        $(".pexels_div").show();

        if($('.pexels_btn_icon').hasClass('hidden'))
            $('.pexels_btn_icon').removeClass('hidden');

        if(!$('.pexels_loader_icon').hasClass('hidden'))
            $('.pexels_loader_icon').addClass('hidden');

        if($('.pexels_show_more_btn_icon').hasClass('hidden'))
            $('.pexels_show_more_btn_icon').removeClass('hidden');

        if(!$('.pexels_show_more_loader_icon').hasClass('hidden'))
            $('.pexels_show_more_loader_icon').addClass('hidden');

        data.videos.forEach((item) => {
            let result_div = `<div data-type="video" data-asset-item="${item.video_files[0].link}" class="figure_searched_assets pexels_asset">
                    <video preload="metadata" playsinline autoplay muted loop poster="${item.video_pictures[0].picture}" src="${item.video_files[0].link}">
                </div>`;
            $(".pexels_result_holder").append(result_div);
      });
    }).fail(function (e) {
        if($('.pexels_btn_icon').hasClass('hidden'))
            $('.pexels_btn_icon').removeClass('hidden');

        if(!$('.pexels_loader_icon').hasClass('hidden'))
            $('.pexels_loader_icon').addClass('hidden');

        if($('.pexels_show_more_btn_icon').hasClass('hidden'))
            $('.pexels_show_more_btn_icon').removeClass('hidden');

        if(!$('.pexels_show_more_loader_icon').hasClass('hidden'))
            $('.pexels_show_more_loader_icon').addClass('hidden');

        statusAlert("Error fetching searched content. Please try again.", "error");
    });
};

$("body").on("click touch touchstart",".pexels_form_btn", function () {
    $(".result_div").hide();
    $(".result_holder").html("");
    let keyword = $(".pexels_form_input").val();
    if (empty(keyword) == false) {
        $(".pexels_result_holder").html("");
        $('.pexels_btn_icon').addClass('hidden')
        $('.pexels_loader_icon').removeClass('hidden')
        PEXELS_PAGINATION = 1;
        get_pexels_data(keyword, 6, PEXELS_PAGINATION);
    }else {
        statusAlert("Search keyword can't be empty, check and try again.", "error");
    }
});

$('body').on('click','.pexels_asset',function(){
    use_this_asset({
        type: $(this).data('type'),
        item: $(this).data('asset-item')
    }, (res) => {})
})

$("body").on("click touch touchstart",".pexels_show_more_btn", function () {
    $('.pexels_show_more_btn_icon').addClass('hidden')
    $('.pexels_show_more_loader_icon').removeClass('hidden')

    let keyword = $(".pexels_form_input").val();
    get_pexels_data(keyword, 10, ++PEXELS_PAGINATION);
});

// GIPHY
let GIPHY_PAGINATION = 0;
let get_giphy_data = (keyword, type, limit, page) => {
    let url = `https://api.giphy.com/v1/${type}/search?api_key=${helper.giphy.key}&offset=${page}&q=${keyword}&limit=${limit}&rating=g&lang=en`;
    $.get(url, function (data) {
        $(".giphy_div").show();

        if($('.giphy_btn_icon').hasClass('hidden'))
            $('.giphy_btn_icon').removeClass('hidden');

        if(!$('.giphy_loader_icon').hasClass('hidden'))
            $('.giphy_loader_icon').addClass('hidden');

        if($('.giphy_show_more_btn_icon').hasClass('hidden'))
            $('.giphy_show_more_btn_icon').removeClass('hidden');

        if(!$('.giphy_show_more_loader_icon').hasClass('hidden'))
            $('.giphy_show_more_loader_icon').addClass('hidden');

        data.data.forEach((item) => {
            let result_div = `<div data-type="image" data-asset-item="${item.images.original.url}" class="figure_searched_assets giphy_asset">
                    <img src="${item.images.original.url}" alt="${item.title}">
                </div>`;
            $(".giphy_result_holder").append(result_div);
        });
    }).fail(function (e) {
        if($('.giphy_btn_icon').hasClass('hidden'))
            $('.giphy_btn_icon').removeClass('hidden');

        if(!$('.giphy_loader_icon').hasClass('hidden'))
            $('.giphy_loader_icon').addClass('hidden');

        if($('.giphy_show_more_btn_icon').hasClass('hidden'))
            $('.giphy_show_more_btn_icon').removeClass('hidden');

        if(!$('.giphy_show_more_loader_icon').hasClass('hidden'))
            $('.giphy_show_more_loader_icon').addClass('hidden');

        statusAlert("Error fetching searched content. Please try again.", "error");
    });
};

$("body").on("click touch touchstart",".giphy_form_btn", function () {
    $(".result_div").hide();
    $(".result_holder").html("");
    let keyword = $(".giphy_form_input").val();
    let type = $(".giphy_form_type").val();

    if(empty(keyword) == false) {
        $(".giphy_result_holder").html("");
        $('.giphy_btn_icon').addClass('hidden')
        $('.giphy_loader_icon').removeClass('hidden')

        GIPHY_PAGINATION = 1;
        get_giphy_data(keyword, type, 6, GIPHY_PAGINATION);
    }else {
        statusAlert("Search keyword can't be empty, check and try again.", "error");
    }
});

$('body').on('click','.giphy_asset',function(){
    use_this_asset({
        type: $(this).data('type'),
        item: $(this).data('asset-item')
    }, (res) => {})
})

$("body").on("click touch touchstart",".giphy_show_more_btn", function () {
    $('.giphy_show_more_btn_icon').addClass('hidden')
    $('.giphy_show_more_loader_icon').removeClass('hidden')

    let keyword = $(".giphy_form_input").val();
    let type = $(".giphy_form_type").val();
    GIPHY_PAGINATION = GIPHY_PAGINATION + 10 + 1;
    get_giphy_data(keyword, type, 10, GIPHY_PAGINATION);
});

// FREESOUND
let FREESOUND_PAGINATION = 0;
let get_freesound_data = (keyword, limit, page) => {
    let url = `https://freesound.org/apiv2/search/text/?token=${helper.freesound.key}&query=${keyword}&format=json&license=attribution&sort=relevance&type=mp3&page_size=${limit}&page=${page}&fields=name,previews,duration,id`;
    $.get(url, function (data) {
        $(".freesound_result_holder").css("column-count", "1");
        $(".freesound_div").show();

        if($('.freesound_btn_icon').hasClass('hidden'))
            $('.freesound_btn_icon').removeClass('hidden');

        if(!$('.freesound_loader_icon').hasClass('hidden'))
            $('.freesound_loader_icon').addClass('hidden');

        if($('.freesound_show_more_btn_icon').hasClass('hidden'))
            $('.freesound_show_more_btn_icon').removeClass('hidden');

        if(!$('.freesound_show_more_loader_icon').hasClass('hidden'))
            $('.freesound_show_more_loader_icon').addClass('hidden');

        data.results.forEach((item) => {
            let result_div = `
            <div class="figure_searched_assets audio_element "> 
                <div>
                    <h4 class="text-xs">
                        ${ucfirst(item.name.split(".")[0]).replace(/_/g," ")}
                        <span style="float: right; margin-right: 5px;">${convert_to_duration(item.duration)}</span>
                    </h4> 
                </div>
                <div style="margin-top: 10px; display: flex; justify-content: space-between; align-items: center;">
                    <audio class="audio_result_item" id="audio_${item.id}" src="${item.previews["preview-hq-mp3"]}" alt="${item.name.split(".")[0].replace(/_/g, " ")}"></audio>
                    <img style="width: 45%; height: 20px; object-fit: cover;" src="/templates/media/audio_wave.gif"/>
                    <div style="display: flex; justify-content: space-between; align-items: center;">

                        <button data-id="${item.id}" title="Play" style="margin-right: 7px;" 
                            class="editor_btn audio_control_btns audio_control_btn_${item.id} play-freesound-audio flex w-full justify-center rounded-md bg-indigo-600 px-2.5 py-2 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4 module-item-icon play-icon-${item.id}">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4 hidden pause-icon-${item.id}">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
                            </svg>
                        </button>
                        <button class="editor_btn freesound_asset flex w-full justify-center rounded-md bg-indigo-600 px-2.5 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" 
                            data-type="audio" 
                            data-asset-item="${item.previews["preview-hq-mp3"]}"
                        >
                            Choose
                        </button>
                    </div>
                </div>
            </div>`;
            $(".freesound_result_holder").append(result_div);
        });
    }).fail(function (e) {
        if($('.freesound_btn_icon').hasClass('hidden'))
            $('.freesound_btn_icon').removeClass('hidden');

        if(!$('.freesound_loader_icon').hasClass('hidden'))
            $('.freesound_loader_icon').addClass('hidden');

        if($('.freesound_show_more_btn_icon').hasClass('hidden'))
            $('.freesound_show_more_btn_icon').removeClass('hidden');

        if(!$('.freesound_show_more_loader_icon').hasClass('hidden'))
            $('.freesound_show_more_loader_icon').addClass('hidden');

        statusAlert("Error fetching searched content. Please try again.", "error");
    });
};

$("body").on("click",".play-freesound-audio", function(){
    audioResultController($(this).data('id'))
})

$("body").on("click touch touchstart",".freesound_form_btn", function () {
    $(".result_div").hide();
    $(".result_holder").html("");
    let keyword = $(".freesound_form_input").val();

    if(empty(keyword) == false) {
        $(".freesound_result_holder").html("");
        $('.freesound_btn_icon').addClass('hidden')
        $('.freesound_loader_icon').removeClass('hidden')

        FREESOUND_PAGINATION = 1;
        get_freesound_data(keyword, 3, FREESOUND_PAGINATION);
    }else {
        statusAlert("Search keyword can't be empty, check and try again.", "error");
    }
});

$('body').on('click','.freesound_asset',function(){
    use_this_asset({
        type: $(this).data('type'),
        item: $(this).data('asset-item')
    }, (res) => {})
})

$("body").on("click touch touchstart",".freesound_show_more_btn", function () {
    $('.freesound_show_more_btn_icon').addClass('hidden')
    $('.freesound_show_more_loader_icon').removeClass('hidden')

    let keyword = $(".freesound_form_input").val();
    get_freesound_data(keyword, 10, ++FREESOUND_PAGINATION);
});

// SLOGAN
let get_slogan_data = (keyword) => {

}

$("body").on("click touch touchstart",".slogan_form_btn", function () {
    $(".result_div").hide();
    $(".result_holder").html("");
    let keyword = $(".slogan_form_input").val();
    if(empty(keyword) == false) {
        $(".slogan_result_holder").html("");
        $('.slogan_btn_icon').addClass('hidden')
        $('.slogan_loader_icon').removeClass('hidden')

        get_slogan_data(keyword);
    }else {
        statusAlert("Search keyword can't be empty, check and try again.", "error");
    }
});

$("body").on("click touch touchstart",".slogan_show_more_btn", function () {
    if ($(".slogan_result_holder .figure_searched_assets:hidden").length < 1) {
        $(".slogan_result_holder .figure_searched_assets").hide();
        $(".slogan_result_holder .figure_searched_assets:lt(6)").show();
    }else {
        $(".slogan_result_holder .figure_searched_assets:hidden:lt(6)").show();
    }
    if ($(".slogan_result_holder .figure_searched_assets:hidden").length < 1) {
        $('.slogan_show_more_btn_icon').text('Show less')
    } else {
        $('.slogan_show_more_btn_icon').text('Show more')
    }
});

// RENDER CONTENT CARD
let render_card_meta = (type, url, meta) => {
    switch (type) {
        case "coffee":
        case "patreon":
            $(".active_editor_target_element .card_block_title").text(meta.title);
            break;
        case "paypal":
            $(".active_editor_target_element .card_block_title").text(
                ucwords(("Click To " + meta.title.split("using")[0]).toLowerCase())
            );
            break;
        case "soundcloud":
            // $(".active_editor_target_element .card_block_avatar img").attr("src",meta.image.url);
            // $(".active_editor_target_element .card_block_name").text(ucwords(meta.title));
            // $(".active_editor_target_element .card_block_username").text(ucwords(meta.author));
            // $(".active_editor_target_element .card_block_audio audio").attr("src", meta.audio.url);
            let frameUrl = `https://w.soundcloud.com/player/?url=${url}&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true`;
            $(".active_editor_target_element .embed-responsive-item-soundcloud").attr("src", frameUrl);
            break;
        case "blog":
            $(".active_editor_target_element .card_block_title").text(ucwords(meta.title));

            if(meta.logo.url)
                $(".active_editor_target_element .card_block_source img").attr("src", meta.logo.url);
            else
                $(".active_editor_target_element .card_block_source img").hide();

            if(meta.date)
                $(".active_editor_target_element .card_block_date").text(date_format(new Date(meta.date), "%d-%m-%Y %H:%M:%S", true));
            else
                $(".active_editor_target_element .card_block_date").hide();
            break;
        case "website":
            $(".active_editor_target_element .card_block_title").text(ucwords(meta.title));
            $(".active_editor_target_element .card_block_name").text(ucfirst(meta.hostname.split(".")[0]));
            $(".active_editor_target_element .card_block_username").text(meta.url);
            if(meta.logo.url)
                $(".active_editor_target_element .card_block_avatar img").attr("src", meta.logo.url);
            else
                $(".active_editor_target_element .card_block_avatar img").hide();
            break;
        case "amazon":
        case "shopify":
            $(".active_editor_target_element .card_block_name").text(ucwords(meta.title));
            $(".active_editor_target_element .card_block_username").text("$" + meta.price);
            $(".active_editor_target_element .card_block_ticker").text(ucfirst("In-stock"));
            $(".active_editor_target_element .card_block_video img").attr("src", meta.image.url);
            break;
        case "twitter":
            $(".active_editor_target_element .card_block_date").text(
              date_format(new Date(meta.date), "%d-%m-%Y %H:%M:%S", true)
            );
            $(".active_editor_target_element .card_block_date").hide();
            $(".active_editor_target_element .card_block_title").html(meta.description);
            $(".active_editor_target_element .card_block_username").text(
              meta.username
            );
            $(".active_editor_target_element .card_block_username").hide();
            $(".active_editor_target_element .card_block_avatar img").attr(
              "src",
              meta.avatar
            );
            $(".active_editor_target_element .card_block_avatar img").hide();
            $(".active_editor_target_element .card_block_name").text(
              ucwords(meta.name)
            );
            $(".active_editor_target_element .card_block_name").hide();
            break;
        case "youtube":
            // var data_to_send = {
            //   token: token,
            //   file: meta.video.url,
            //   extension: "mp4",
            //   size: 30000000,
            //   type: "video",
            // };
    
            // callAPIPost("/remote/upload_file", data_to_send, function (report) {
            // if (report.status == 200) {
            // BEGINING OF PREVIOUS AKA'ABA MUSA AKIDI YOUTUBE INTEGRATION
            // $(".active_editor_target_element .card_block_cover video").attr(
            //   "src",
            //   meta.url
            // );
            $(".active_editor_target_element .card_block_username").text(ucwords(meta.author));
            let v_image = "";
            if (typeof meta.image === "object" && meta.image !== null) {
                v_image = meta.image.url;
            } else {
                v_image = meta.image;
            }
            $(".active_editor_target_element .card_block_cover video").attr("poster",v_image);
    
            $(".active_editor_target_element .card_block_name").text(ucwords(meta.title.toLowerCase()));
            // width="200" height="113"
            let new_meta = meta.iframe.replace(`width="200"`, `min-width="100%"`);
            new_meta = new_meta.replace(`height="113"`, `min-height="100%"`);
            $(".active_editor_target_element .card_block_cover video").replaceWith(new_meta);
            // $(".active_editor_target_element").html(new_meta);
            // console.log($(".active_editor_target_element").html());
            // END OF AKA'ABA MUSA AKIDI YOUTUBE PREVIOUS INTEGRATION
            // } else {
            //   statusAlert(
            //     "Uh uh! an error was encountered while uploading file.",
            //     "error"
            //   );
            // }
            // });
            break;
    }
    setTimeout(() => {
        element_customizer({
            type: "javascript", 
            name: "href", 
            item: url
        }, () => {});
        // re_renderMoveable();
    }, 100);
};

let get_card_meta = (type, url) => {
    url = "https://" + url.replace(/^.*:\/\//i, "");
    if (validURL(url)) {
        // $(".createMyCardBtn").addClass("is-loading").text("");
        if (empty(url)) {
            // $(".createMyCardBtn")
            //     .removeClass("is-loading")
            //     .text($(".createMyCardBtn").attr("alt"));
            statusAlert(`Oh so sorry! your ${type.toUpperCase()} link can't be left blank.`, "error");
        } else {
            if (
                url.toLowerCase().includes(type.toLowerCase()) ||
                type == "blog" ||
                type == "website" ||
                type == "shopify"
            ) {
                let meta_url = `/remote/get_meta?token=${token}&url=${url}`;
                $.get(meta_url, function (data) {
                    // $(".createMyCardBtn")
                    //     .removeClass("is-loading")
                    //     .text($(".createMyCardBtn").attr("alt"));
        
                    render_card_meta(type, url, data.data);
                }).fail(function (e) {
                    // $(".createMyCardBtn")
                    //     .removeClass("is-loading")
                    //     .text($(".createMyCardBtn").attr("alt"));
                    statusAlert("Error fetching searched content. Please try again.", "error");
                });
            } else {
                // $(".createMyCardBtn")
                //     .removeClass("is-loading")
                //     .text($(".createMyCardBtn").attr("alt"));
                statusAlert(`Your specified url doesn't seem to be a valid ${type.toUpperCase()} link.`, "error");
            }
        }
    }else {
        statusAlert("Uh uh! card url you entered is invalid, check and correct it.", "error");
    }
};

// DATE FORMATER
let date_format = (date, fstr, utc) => {
    utc = utc ? "getUTC" : "get";
    return fstr.replace(/%[YmdHMS]/g, function (m) {
        switch (m) {
        case "%Y":
            return date[utc + "FullYear"]();
        case "%m":
            m = 1 + date[utc + "Month"]();
            break;
        case "%d":
            m = date[utc + "Date"]();
            break;
        case "%H":
            m = date[utc + "Hours"]();
            break;
        case "%M":
            m = date[utc + "Minutes"]();
            break;
        case "%S":
            m = date[utc + "Seconds"]();
            break;
        default:
            return m.slice(1);
        }
        return ("0" + m).slice(-2);
    });
};

// VIDEO RECORDING
let recorder;
let video;

$("#video_recording_btn").on("click", function () {
    video = document.getElementById("presenter_video");
    var editor_height = Number($("#editor-wrapper").css("height").replace("px", ""));
    var editor_width = Number($("#editor-wrapper").css("width").replace("px", ""));

    if ($("#video_recording_btn").hasClass("recording_active") === false){
        if (hasGetUserMedia()) {
            captureCamera(function (camera) {
                video.muted = true;
                video.volume = 0;
                video.srcObject = camera;
                video.controls = false;

                recorder = RecordRTC(camera, {
                    recorderType: MediaStreamRecorder,
                    mimeType: "video/webm;codecs=h264",
                    videoBitsPerSecond: 2097152,
                    type: "video",
                    disableLogs: true,
                    checkForInactiveTracks: true,
                    video: {
                        width: editor_width,
                        height: editor_height,
                    },
                });
                recorder.startRecording();
                recorder.camera = camera;

                $("#video_recording_btn").addClass("recording_active");
                $("#video_recording_btn").html(`
                            <svg style="width: 20px; margin-top: 0px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                <path d="M6.15 6.153a7 7 0 0 0 9.696 9.696m2.003 -2.001a7 7 0 0 0 -9.699 -9.695" />
                                <path d="M9.13 9.122a3 3 0 0 0 3.743 3.749m2.001 -2.009a3 3 0 0 0 -3.737 -3.736" />
                                <path d="M8 16l-2.091 3.486a1 1 0 0 0 .857 1.514h10.468a1 1 0 0 0 .857 -1.514l-2.091 -3.486" />
                                <line x1="3" y1="3" x2="21" y2="21" />
                            </svg>
                            Stop Recording
                        `);
            });
        } else {
        alert("User media is not supported by your browser");
        }
    } else {
        recorder.stopRecording(stopVideoRecording);
        $("#video_recording_btn").removeClass("recording_active");
        $("#video_recording_btn").html(`
            <svg style="width: 20px; margin-top: 0px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                <circle cx="12" cy="10" r="7" />
                <circle cx="12" cy="10" r="3" />
                <path d="M8 16l-2.091 3.486a1 1 0 0 0 .857 1.514h10.468a1 1 0 0 0 .857 -1.514l-2.091 -3.486" />
            </svg>
            Record From Cam
        `);
    }
});
let hasGetUserMedia = () => {
    return (
      navigator.getUserMedia ||
      navigator.webkitGetUserMedia ||
      navigator.mozGetUserMedia ||
      navigator.msGetUserMedia
    );
};
  
let captureCamera = (callback) => {
    var videoConstraints = {
        video: true,
        audio: true,
        echoCancellation: true,
    };
    navigator.mediaDevices
        .getUserMedia(videoConstraints)
        .then(function (camera) {
                callback(camera);
            })
        .catch(function (error) {
            statusAlert(
                "Unable to start your camera, check your browser settings.",
                "error"
            );
        });
};
  
let captureMicrophone = (callback) => {
var videoConstraints = {
    video: false,
    audio: true,
    echoCancellation: true,
};
navigator.mediaDevices
    .getUserMedia(videoConstraints)
    .then(function (microphone) {
    callback(microphone);
    })
    .catch(function (error) {
    statusAlert(
        "Unable to start your microphone, check your browser settings.",
        "error"
    );
    });
};
  
let stopVideoRecording = () => {
var video_blob = recorder.getBlob();
var mp4_blob = new Blob([video_blob], { type: "video/mp4" });
var video_url = URL.createObjectURL(mp4_blob);
blobToDataURL(mp4_blob, function (dataURL) {
    video.src = video.srcObject = null;

    recorder.camera.getTracks().forEach((track) => track.stop());
    recorder.camera.stop();
    recorder.destroy();
    recorder = null;

    var data_to_send = {
    token: token,
    file: dataURL,
    extension: "mp4",
    size: parseFloat(bytesToSize(video_blob.size)),
    type: "video",
    };

    callAPIPost("/remote/upload_file", data_to_send, function (report) {
    video.muted = false;
    video.volume = 1;
    video.src = report.data;
    if (report.status == 200) {
        $(".video_recording_btn")
        .removeClass("is-loading")
        .text($(".video_recording_btn").attr("alt"));
        $(".video_recording_btn")
        .prepend(`<svg style="width: 17px; margin-top: 1px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                    <circle cx="12" cy="10" r="7" />
                    <circle cx="12" cy="10" r="3" />
                    <path d="M8 16l-2.091 3.486a1 1 0 0 0 .857 1.514h10.468a1 1 0 0 0 .857 -1.514l-2.091 -3.486" />
                </svg>`);
        statusAlert(
        "Great, your file has been uploaded to server successfully.",
        "info"
        );
    } else {
        $(".video_recording_btn")
        .removeClass("is-loading")
        .text($(".video_recording_btn").attr("alt"));
        $(".video_recording_btn")
        .prepend(`<svg style="width: 17px; margin-top: 1px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                    <circle cx="12" cy="10" r="7" />
                    <circle cx="12" cy="10" r="3" />
                    <path d="M8 16l-2.091 3.486a1 1 0 0 0 .857 1.514h10.468a1 1 0 0 0 .857 -1.514l-2.091 -3.486" />
                </svg>`);
        statusAlert(
        "Uh uh! an error was encountered while uploading file.",
        "error"
        );
    }
    });
});
};

export default {
    changeAnchorsColor,
    removeElement,
    duplicateElement,
    getActiveElementData,
    setActiveElementData,
    use_this_asset,
    element_customizer,
    remove_editor_active_class,
    set_manual_zoom_level,
    engage_data_visibility,
    set_list_bulletin,
    videoFitting,
    render_card_meta
}