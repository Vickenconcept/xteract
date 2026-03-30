import editorFunctool from "./editor-functool";

const timer = (ms) => new Promise((res) => setTimeout(res, ms));
let asset_array;
let array_to_loop;
let presentater_video_listeners = false;
var user_country;

let searchParams = new URLSearchParams(window.location.search);
let template_value = searchParams.get("type");
var is_template = empty(template_value) ? false : true;

var flow_id_from_url = window.location.href.split("/").pop().split("?")[0];

// var edit_id =
//   is_template === true
//     ? 0
//     : validateEmail(
//         isNaN(flow_id_from_url) ? atob(flow_id_from_url) : flow_id_from_url
//       )
//     ? atob(flow_id_from_url.toString())
//     : isNaN(flow_id_from_url) === false
//     ? Number(flow_id_from_url)
//     : 0;

let old_agora_rtc_token;
let old_agora_rtm_token;
let agora_rtc_client;
let screenClient;
let agroa_rtc_screen_client;
let agora_rtm_client;
let rtm_channel;
let localInvitation;
let remoteInvitation;
let call_level;

window.addEventListener("load", function(event) {
    // MAKE TEXT BLOCK EDITABLE
    document.addEventListener('dblclick', function(e){
        e.stopPropagation();

        let active_editor_target_element = document.querySelector('.active_editor_target_element')

        if(active_editor_target_element && 
            ["text","slogan","button"].includes(active_editor_target_element.getAttribute("active_block_type"))
            && e.target.classList.contains('active_editor_target_element'))
        {
            active_editor_target_element.style.cursor = "text"
            active_editor_target_element.setAttribute("contentEditable", true)
            active_editor_target_element.focus();

            active_editor_target_element.addEventListener("blur", function () {
                active_editor_target_element.style.cursor = "move"
                active_editor_target_element.removeAttribute("contentEditable");
            });
            active_editor_target_element.addEventListener("keyup", function () {
                re_renderMoveable();
                document.getElementsByClassName('editor_brick_text_field')[0].value = active_editor_target_element.innerText
            });
            
        }
    })
});

// ELEMENT EDITABLE
const customizer_container = document.body;
const frameMap = new Map();

let moveable;
let selecto;
let export_area_marker;
let targets = [];
let previousActiveModule;

let re_renderMoveable = (action = "", reset = false) => {
    empty(export_area_marker) == false ? export_area_marker.destroy() : "";
    let active_editor_target_element = document.querySelector('.active_editor_target_element')

    if(action != "board"){
        if(reset === true){
            if(["customizer","presenter"].includes(action) || ["customizer","presenter"].includes(previousActiveModule)){
                if(active_editor_target_element.getAttribute("active_block_type") != "board") {
                    if (!empty(moveable)) moveable.destroy();
                    // initMoveable();
                }
            }else{
                if(!empty(moveable)) moveable.updateTarget();
            }
        }else{
            if(!empty(moveable)) moveable.updateTarget();
        }
        previousActiveModule = action;
    }
    // editorFunctool.changeAnchorsColor();
}

function empty(str){
    return (!str || str.length === 0 );
}

function validateEmail(val){
    
}