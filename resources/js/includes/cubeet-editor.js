let domain_tld_json;
$.getJSON("../domain_tld.json", function (json) {
  domain_tld_json = json;
});

let asset_array;
let array_to_loop;
let editing = JSON.parse($("#editor_script").attr("editing"));
const timer = (ms) => new Promise((res) => setTimeout(res, ms));
let presentater_video_listeners = false;
var user_country;

let searchParams = new URLSearchParams(window.location.search);
let template_value = searchParams.get("type");
var is_template = empty(template_value) ? false : true;

var flow_id_from_url = window.location.href.split("/").pop().split("?")[0];

var edit_id =
  is_template === true
    ? 0
    : validateEmail(
        isNaN(flow_id_from_url) ? atob(flow_id_from_url) : flow_id_from_url
      )
    ? atob(flow_id_from_url.toString())
    : isNaN(flow_id_from_url) === false
    ? Number(flow_id_from_url)
    : 0;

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

let joinAudioElement = document.createElement("audio");
joinAudioElement.setAttribute(
  "src",
  SERVER + "/my_assets/media/join_sound.wav"
);

let leaveAudioElement = document.createElement("audio");
leaveAudioElement.setAttribute(
  "src",
  SERVER + "/my_assets/media/leave_sound.wav"
);

let incomingAudioElement = document.createElement("audio");
incomingAudioElement.setAttribute(
  "src",
  SERVER + "/my_assets/media/incoming_call_tone.mp3"
);
incomingAudioElement.setAttribute("loop", true);

let outgoingAudioElement = document.createElement("audio");
outgoingAudioElement.setAttribute(
  "src",
  SERVER + "/my_assets/media/outgoing_call_tone.mp3"
);
outgoingAudioElement.setAttribute("loop", true);

let rtc = {
  app_id: "",
  mode: "rtc",
  codec: "vp8",
  channel: "",
  caller_info: {},
  joined: false,
  published: false,
  localStream: null,
  remoteStream: [],
  videoIsMute: false,
  audioIsMute: false,
  incoming: false,
  converse: "video",
  screen_share: false,
  screenStream: null,
};
function _x(x) {
  return document.getElementById(x);
}

let answer_tags = ["i", "ii", "iii", "iii"];

let answer_tags_array = [
  ["A", "B", "C", "D"],
  ["a", "b", "c", "d"],
  ["i", "ii", "iii", "iv"],
  [1, 2, 3, 4],
  ["⭐", "⭐", "⭐", "⭐"],
];

$(document).ready(function () {
  if (editing === true) {
    $("[default_menu]").show();
    $(".options_menu_controller").trigger("click");
    $(window).resize(function (e) {
      changeAnchorsColor();
      re_renderMoveable("window_resize", true);
    });
    window.open = function (url, windowName, windowFeatures) {};
    if (document.getElementById("presenter_video")) {
      let video_tag = $("#presenter_video")[0];
      video_tag.pause();
      $(".presenter_video_player_btn").show();
    }
    if (document.getElementById("file-upload")) {
      console.log("this is file uploader ");
      initializeFileUploader();
    }

    getSavedChanges();

    let create_template = searchParams.get("template");
    if (create_template == true || create_template == "true") {
      $("#exportTemplateBtn").show();
    }
  } else {
    if (document.getElementById("presenter_video")) {
      presenter_video_listeners();
    }
    getCountry(function (country) {
      user_country = country;
    });

    if (typeof AgoraRTM != "undefined") {
      setTimeout(() => {
        startRTMClient();
      }, 3000);
    }

    if (typeof Twilio != "undefined" && Number(edit_id) > 0) {
      initTwilioClient();
    }
  }

  setTimeout(() => {
    loopAnimation();
  }, 1000);

  // MESSAGE INPUT FIELDS AND MESSAGES
  $("[contenteditable]").focusout(function () {
    var element = $(this);
    if (!element.text().trim().length) {
      element.empty();
    }
  });
});

// FILE UPLOADER
var media_type;
var file_extension;
var image_uploaded_file;
function initializeFileUploader() {
  console.log("inside init");
  function Init() {
    var fileSelect = document.getElementById("file-upload");
    var fileDrag = document.getElementById("file-drag");
    fileSelect.addEventListener("change", fileSelectHandler, false);
    fileDrag.addEventListener("drop", fileSelectHandler, false);
  }

  function fileSelectHandler(e) {
    var files = e.target.files || e.dataTransfer.files;
    for (var i = 0, f; (f = files[i]); i++) {
      parseFile(f);
      image_uploaded_file = f;
    }
  }
  function parseFile(file) {
    var fileClass = file.type;
    file_extension = fileClass.split("/")[1];
    var fileType = fileClass.split("/")[0];
    var fileName = file.name;
    var isGood = /\.(?=gif|jpg|png|jpeg|svg|webp|mp4|webm|mov|mp3|wav)/gi.test(
      fileName
    );
    document.getElementById("file-video").src = "";
    document.getElementById("file-video").classList.add("hidden");
    document.getElementById("file-image").src = "";
    document.getElementById("file-image").classList.add("hidden");
    document.getElementById("file-audio").src = "";
    document.getElementById("file-audio-cover").classList.add("hidden");
    if (isGood) {
      if (fileType.toLowerCase() == "image") {
        media_type = "image";
        document.getElementById("start").classList.add("hidden");
        document.getElementById("response").classList.remove("hidden");
        document.getElementById("file-image").classList.remove("hidden");
        document.getElementById("file-image").src = URL.createObjectURL(file);
      }
      if (fileType.toLowerCase() == "video") {
        media_type = "video";
        document.getElementById("start").classList.add("hidden");
        document.getElementById("response").classList.remove("hidden");
        document.getElementById("file-video").classList.remove("hidden");
        document.getElementById("file-video").src = URL.createObjectURL(file);
      }
      if (fileType.toLowerCase() == "audio") {
        media_type = "audio";
        document.getElementById("start").classList.add("hidden");
        document.getElementById("response").classList.remove("hidden");
        document.getElementById("file-audio-cover").classList.remove("hidden");
        document.getElementById("file-audio").src = URL.createObjectURL(file);
      }
    } else {
      statusAlert(
        "File uploaded is not an image, audio or a video, check and retry.",
        "error"
      );
    }
  }

  if (window.File && window.FileList && window.FileReader) {
    Init();
  } else {
    document.getElementById("file-drag").style.display = "none";
  }
}

function uploadFile() {
  $(".uploadFileBtn").addClass("is-loading").text("");
  var file = image_uploaded_file;
  var fileSizeLimit = 30;
  if (typeof file != "undefined") {
    if (file.size <= fileSizeLimit * 1024 * 1024) {
      blobToDataURL(file, function (file_blob) {
        var data_to_send = {
          token: token,
          file: file_blob,
          extension: file_extension == "mpeg" ? "mp3" : file_extension,
          size: file.size,
          type: media_type,
          is_logo: "false",
        };

        callAPIPost("/remote/upload_file", data_to_send, function (report) {
          if (report.status == 200) {
            if (
              $(".active_editor_target_element").attr("active_block_type") ==
              "presenter"
            ) {
              $(".active_editor_target_element .card_block_video video").attr(
                "src",
                report.data
              );
            } else {
              element_customizer("attribute", "src", `${report.data}`);
            }
            document.getElementById("start").classList.remove("hidden");
            document.getElementById("response").classList.add("hidden");
            document.getElementById("file-upload-form").reset();
            document.getElementById("file-video").src = "";
            document.getElementById("file-video").classList.add("hidden");
            document.getElementById("file-image").src = "";
            document.getElementById("file-image").classList.add("hidden");
            document.getElementById("file-audio").src = "";
            document.getElementById("file-audio-cover").classList.add("hidden");
            $(".uploadFileBtn")
              .removeClass("is-loading")
              .text($(".uploadFileBtn").attr("alt"));
            $(".uploadFileBtn")
              .prepend(`<svg style="width: 17px; margin-top: 1px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                            <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
                            <polyline points="7 9 12 4 17 9" />
                            <line x1="12" y1="4" x2="12" y2="16" />
                        </svg>`);
            statusAlert(
              "Great, your file has been uploaded to server successfully.",
              "info"
            );
          } else {
            document.getElementById("start").classList.remove("hidden");
            document.getElementById("response").classList.add("hidden");
            document.getElementById("file-upload-form").reset();
            document.getElementById("file-video").src = "";
            document.getElementById("file-video").classList.add("hidden");
            document.getElementById("file-image").src = "";
            document.getElementById("file-image").classList.add("hidden");
            document.getElementById("file-audio").src = "";
            document.getElementById("file-audio-cover").classList.add("hidden");
            $(".uploadFileBtn")
              .removeClass("is-loading")
              .text($(".uploadFileBtn").attr("alt"));
            $(".uploadFileBtn")
              .prepend(`<svg style="width: 17px; margin-top: 1px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                            <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
                            <polyline points="7 9 12 4 17 9" />
                            <line x1="12" y1="4" x2="12" y2="16" />
                        </svg>`);
            statusAlert(
              "Uh uh! an error was encountered while uploading file.",
              "error"
            );
          }
        });
      });
    } else {
      statusAlert(
        "Please upload a smaller file of not more than " +
          fileSizeLimit +
          "MB in size.",
        "error"
      );
    }
  } else {
    statusAlert(
      "Please choose an image or video file from your device to upload.",
      "error"
    );
  }
}

// CHANGE ANCHOR COLORS BASED ON EDITOR BACKGROUND COLOR
let changeAnchorsColor = () => {
  setTimeout(() => {
    if ($("#editor-wrapper").css("background-color") == "rgb(255, 255, 255)") {
      $(".moveable-control, .moveable-line").css("background", "var(--color)");
      $(".moveable-control").css("border-color", "var(--color)");
      // document.querySelector(".moveable-guideline").setAttribute('style', 'color: var(--color) !important');
    } else {
      $(".moveable-control, .moveable-line").css(
        "background",
        "var(--white_color)"
      );
      $(".moveable-control").css("border-color", "var(--white_color)");
    }
  }, 200);
};

// RANGE SECLECTOR
const range = document.querySelectorAll(".range"),
  rangeV = document.querySelectorAll(".rangeV");

Array.from(range).forEach(function (range, i) {
  setValue = () => {
    const newValue = Number(
        ((range.value - range.min) * 100) / (range.max - range.min)
      ),
      newPosition = 10 - newValue * 0.2;
    rangeV[i].innerHTML = `<span>${range.value}</span>`;
    rangeV[i].style.left = `calc(${newValue}% + (${newPosition}px))`;
  };
  range.addEventListener("input", setValue);
  document.addEventListener("DOMContentLoaded", setValue);
});

// ELEMENT EDITABLE
let moveable;
let selecto;
let export_area_marker;
const customizer_container = document.body;
const frameMap = new Map();
let targets = [];
let previousActiveModule;

let re_renderMoveable = (action = "", reset = false) => {
  if (editing === true) {
    empty(export_area_marker) == false ? export_area_marker.destroy() : "";

    if (action != "board") {
      if (reset === true) {
        if (
          ["customizer", "presenter"].includes(action) ||
          ["customizer", "presenter"].includes(previousActiveModule)
        ) {
          if (
            $(".active_editor_target_element").attr("active_block_type") !=
            "board"
          ) {
            if (!empty(moveable)) {
              moveable.destroy();
            }
            initMoveable();
          }
        } else {
          if (!empty(moveable)) {
            moveable.updateTarget();
          }
        }
      } else {
        if (!empty(moveable)) {
          moveable.updateTarget();
        }
      }
      previousActiveModule = action;
    }

    changeAnchorsColor();

    // MOVABLE FOR MARKER
    export_area_marker = new Moveable(document.body, {
      target: document.querySelector("#editor-wrapper"),
      snappable: false,
      snapThreshold: 5,
      isDisplaySnapDigit: true,
      snapGap: true,
      snapElement: true,
      snapVertical: true,
      snapHorizontal: true,
      snapCenter: true,
      snapDigit: 0,
      draggable: false,
      scalable: false,
      resizable: false,
      rotatable: false,
      keepRatio: false,
      throttleResize: 0,
      renderDirections: ["s", "n", "w", "e"],
      edge: false,
      zoom: 1,
      origin: false,
      padding: { left: 7, top: 7, right: 7, bottom: 7 },
    });

    export_area_marker.on("scale", ({ target, transform }) => {
      target.style.transform = transform;
    });

    export_area_marker.on("resize", ({ target, width, height }) => {
      target.style.width = `${width}px`;
      target.style.height = `${height}px`;
    });
  }
};

let initMoveable = () => {
  if (editing === true) {
    var edit_type = empty(
      $(".active_editor_target_element").attr("active_block_type")
    )
      ? ""
      : $(".active_editor_target_element").attr("active_block_type");

    // empty(selecto) == false? selecto.destroy() : '';

    // SELECTO MODULE
    selecto = new Selecto({
      customizer_container,
      dragContainer: ".editor_target_element_container",
      selectableTargets: [".editor_target_element"],
      hitRate: 0,
      selectByClick: true,
      selectFromInside: false,
      toggleContinueSelect: ["shift"],
      ratio: 0,
    });

    selecto
      .on("dragStart", (e) => {
        const target = e.inputEvent.target;
        if (
          moveable.isMoveableElement(target) ||
          targets.some((t) => t === target || t.contains(target))
        ) {
          e.stop();
        }
      })
      .on("select", (e) => {
        targets = e.selected;
        moveable.target = targets;
        changeAnchorsColor();
      })
      .on("selectEnd", (e) => {
        if (e.isDragStart) {
          e.inputEvent.preventDefault();

          setTimeout(() => {
            moveable.dragStart(e.inputEvent);
          });
        }
      });

    // MOVEABLE MODULE
    moveable = new Moveable(customizer_container, {
      target: document.querySelector(".active_editor_target_element"),
      elementGuidelines: [
        document.querySelector("#editor-wrapper"),
        document.querySelector(".editor_target_element"),
      ],
      snappable: true,
      snapThreshold: 5,
      isDisplaySnapDigit: true,
      snapGap: true,
      snapElement: true,
      snapVertical: true,
      snapHorizontal: true,
      snapCenter: true,
      snapDigit: 0,
      draggable: ["presenter"].includes(edit_type) ? false : true,
      scalable: ["presenter"].includes(edit_type) ? false : true,
      resizable: ["presenter"].includes(edit_type) ? false : true,
      rotatable: ["presenter"].includes(edit_type) ? false : true,
      keepRatio: false,
      throttleResize: 0,
      renderDirections: ["presenter"].includes(edit_type)
        ? ["s", "n", "w", "e"]
        : ["s", "n", "w", "e", "nw", "ne", "sw", "se"],
      edge: false,
      zoom: 0.8,
      origin: false,
      padding: { left: 7, top: 7, right: 7, bottom: 7 },
    });

    moveable.on("click", (e) => {
      const target = e.target;
    });

    moveable.on("clickGroup", (e) => {
      selecto.clickTarget(e.inputEvent, e.inputTarget);
    });

    moveable.on("dragStart", (e) => {
      const target = e.target;

      if (!frameMap.has(target)) {
        let { x, y, z } = getTranslateValues(target);
        frameMap.set(target, {
          translate: [Number(x), Number(y), Number(z)],
        });
      }
      const frame = frameMap.get(target);

      e.set(frame.translate);
    });

    moveable.on("dragGroupStart", (e) => {
      e.events.forEach((ev) => {
        const target = ev.target;

        if (!frameMap.has(target)) {
          let { x, y, z } = getTranslateValues(target);
          frameMap.set(target, {
            translate: [Number(x), Number(y), Number(z)],
          });
        }
        const frame = frameMap.get(target);

        ev.set(frame.translate);
      });
    });

    moveable.on("dragGroup", (e) => {
      e.events.forEach((ev) => {
        const target = ev.target;
        const frame = frameMap.get(target);
        frame.translate = ev.beforeTranslate;
        target.style.transform = `translate(${frame.translate[0]}px, ${frame.translate[1]}px)`;
      });
    });

    moveable.on("drag", (e, transform) => {
      const target = e.target;
      const frame = frameMap.get(target);
      frame.translate = e.beforeTranslate;
      target.style.transform = `translate(${frame.translate[0]}px, ${frame.translate[1]}px)`;
      $(".active_editor_target_element").attr("transformation", transform);
    });

    moveable.on("scale", ({ target, transform }) => {
      target.style.transform = transform;
    });

    moveable.on("rotate", ({ target, transform }) => {
      target.style.transform = transform;
    });

    moveable.on("resize", ({ target, width, height }) => {
      if (["text", "slogan"].includes($(target).attr("active_block_type"))) {
        textFit($(".active_editor_target_element"), { multiLine: true });
      }
      target.style.width = `${width}px`;
      target.style.height = `${height}px`;
    });
  }
};
initMoveable();

let getTranslateValues = (element) => {
  const style = window.getComputedStyle(element);
  const matrix =
    style["transform"] || style.webkitTransform || style.mozTransform;

  // No transform property. Simply return 0 values.
  if (matrix === "none" || typeof matrix === "undefined") {
    return {
      x: 0,
      y: 0,
      z: 0,
    };
  }

  // Can either be 2d or 3d transform
  const matrixType = matrix.includes("3d") ? "3d" : "2d";
  const matrixValues = matrix.match(/matrix.*\((.+)\)/)[1].split(", ");

  // 2d matrices have 6 values
  // Last 2 values are X and Y.
  // 2d matrices does not have Z value.
  if (matrixType === "2d") {
    return {
      x: matrixValues[4],
      y: matrixValues[5],
      z: 0,
    };
  }

  // 3d matrices have 16 values
  // The 13th, 14th, and 15th values are X, Y, and Z
  if (matrixType === "3d") {
    return {
      x: matrixValues[12],
      y: matrixValues[13],
      z: matrixValues[14],
    };
  }
};

// COLOR PICKER
if (editing === true) {
  AColorPicker.from(".border_color_picker").on("change", (picker, color) => {
    element_customizer("style", "border-color", color);
  });

  AColorPicker.from(".tint_color_picker").on("change", (picker, color) => {
    element_customizer("tint", "tint-color", rgbToHex(color));
  });

  AColorPicker.from(".background_color_picker").on(
    "change",
    (picker, color) => {
      element_customizer("style", "background-color", color);
    }
  );

  AColorPicker.from(".text_color_picker").on("change", (picker, color) => {
    element_customizer("style", "color", color);
  });

  AColorPicker.from(".shadow_color_picker").on("change", (picker, color) => {
    element_customizer("style", "filter", `drop-shadow(2px 4px 6px ${color})`);
  });

  AColorPicker.from(".engage_button_color_picker").on(
    "change",
    (picker, color) => {
      $(".engage_data_submit, .social_media_handle").css("background", color);
    }
  );
}

// UNSPLASH
let UNSPLASH_PAGINATION = 0;
let get_unsplash_data = (keyword, limit, page) => {
  let url = `https://api.unsplash.com/search/photos?client_id=${UNSPLASH_API_KEY}&page=${page}&query=${keyword}&per_page=${limit}`;
  $.get(url, function (data) {
    $(".unsplash_div").show();
    $(".unsplash_form_btn")
      .removeClass("is-loading")
      .text($(".unsplash_form_btn").attr("alt"));
    $(
      ".unsplash_form_btn"
    ).prepend(`<svg style="width: 16px; margin-right: 3px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <circle cx="10" cy="10" r="7" />
            <line x1="21" y1="21" x2="15" y2="15" />
        </svg>`);
    $(".unsplash_show_more_btn")
      .removeClass("is-loading")
      .text($(".unsplash_show_more_btn").attr("alt"));
    $(
      ".unsplash_show_more_btn"
    ).prepend(`<svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <polyline points="6 9 12 15 18 9" />
        </svg>`);
    data.results.forEach((item) => {
      let result_div = `<div onclick="use_this_asset('image', '${item.urls.raw}')" class="figure_searched_assets" alt="${item.alt_description}">
              <img src="${item.urls.raw}">
          </div>`;
      $(".unsplash_result_holder").append(result_div);
    });
  }).fail(function (e) {
    $(".unsplash_form_btn")
      .removeClass("is-loading")
      .text($(".unsplash_form_btn").attr("alt"));
    $(
      ".unsplash_form_btn"
    ).prepend(`<svg style="width: 16px; margin-right: 3px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <circle cx="10" cy="10" r="7" />
            <line x1="21" y1="21" x2="15" y2="15" />
        </svg>`);
    $(".unsplash_show_more_btn")
      .removeClass("is-loading")
      .text($(".unsplash_show_more_btn").attr("alt"));
    $(
      ".unsplash_show_more_btn"
    ).prepend(`<svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <polyline points="6 9 12 15 18 9" />
        </svg>`);
    statusAlert("Error fetching searched content. Please try again.", "error");
  });
};

$(".unsplash_form_btn").on("click touch touchstart", function () {
  $(".result_div").hide();
  $(".result_holder").html("");
  let keyword = $(".unsplash_form_input").val();
  if (empty(keyword) == false) {
    $(".unsplash_result_holder").html("");
    $(this).addClass("is-loading").text("");
    UNSPLASH_PAGINATION = 1;
    get_unsplash_data(keyword, 6, UNSPLASH_PAGINATION);
  } else {
    statusAlert("Search keyword can't be empty, check and try again.", "error");
  }
});

$(".unsplash_form_input").on("keyup", function () {
  let keyword = $(".unsplash_form_input").val();
  if (empty(keyword)) {
    $(".unsplash_result_holder").html("");
    $(".unsplash_div").hide();
  }
});

$(".unsplash_show_more_btn").on("click touch touchstart", function () {
  $(this).addClass("is-loading").text("");
  let keyword = $(".unsplash_form_input").val();
  get_unsplash_data(keyword, 10, ++UNSPLASH_PAGINATION);
});

// PEXELS
let PEXELS_PAGINATION = 0;
let get_pexels_data = (keyword, limit, page) => {
  let url = `https://api.pexels.com/videos/search?page=${page}&query=${keyword}&per_page=${limit}`;

  $.ajaxSetup({
    headers: {
      Authorization: `${PEXELS_API_KEY}`,
    },
  });
  $.get(url, function (data) {
    $(".pexels_div").show();
    $(".pexels_form_btn")
      .removeClass("is-loading")
      .text($(".pexels_form_btn").attr("alt"));
    $(
      ".pexels_form_btn"
    ).prepend(`<svg style="width: 16px; margin-right: 3px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <circle cx="10" cy="10" r="7" />
            <line x1="21" y1="21" x2="15" y2="15" />
        </svg>`);
    $(".pexels_show_more_btn")
      .removeClass("is-loading")
      .text($(".pexels_show_more_btn").attr("alt"));
    $(
      ".pexels_show_more_btn"
    ).prepend(`<svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <polyline points="6 9 12 15 18 9" />
        </svg>`);
    data.videos.forEach((item) => {
      let result_div = `<div onclick="use_this_asset('video', '${item.video_files[0].link}')" class="figure_searched_assets">
              <video preload="metadata" playsinline autoplay muted loop poster="${item.video_pictures[0].picture}" src="${item.video_files[0].link}">
          </div>`;
      $(".pexels_result_holder").append(result_div);
    });
  }).fail(function (e) {
    $(".pexels_form_btn")
      .removeClass("is-loading")
      .text($(".pexels_form_btn").attr("alt"));
    $(
      ".pexels_form_btn"
    ).prepend(`<svg style="width: 16px; margin-right: 3px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <circle cx="10" cy="10" r="7" />
            <line x1="21" y1="21" x2="15" y2="15" />
        </svg>`);
    $(".pexels_show_more_btn")
      .removeClass("is-loading")
      .text($(".pexels_show_more_btn").attr("alt"));
    $(
      ".pexels_show_more_btn"
    ).prepend(`<svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <polyline points="6 9 12 15 18 9" />
        </svg>`);
    statusAlert("Error fetching searched content. Please try again.", "error");
  });
};

$(".pexels_form_btn").on("click touch touchstart", function () {
  $(".result_div").hide();
  $(".result_holder").html("");
  let keyword = $(".pexels_form_input").val();
  if (empty(keyword) == false) {
    $(".pexels_result_holder").html("");
    $(this).addClass("is-loading").text("");
    PEXELS_PAGINATION = 1;
    get_pexels_data(keyword, 6, PEXELS_PAGINATION);
  } else {
    statusAlert("Search keyword can't be empty, check and try again.", "error");
  }
});

$(".pexels_form_input").on("keyup", function () {
  let keyword = $(".pexels_form_input").val();
  if (empty(keyword)) {
    $(".pexels_result_holder").html("");
    $(".pexels_div").hide();
  }
});

$(".pexels_show_more_btn").on("click touch touchstart", function () {
  $(this).addClass("is-loading").text("");
  let keyword = $(".pexels_form_input").val();
  get_pexels_data(keyword, 10, ++PEXELS_PAGINATION);
});

// GIPHY
let GIPHY_PAGINATION = 0;
let get_giphy_data = (keyword, type, limit, page) => {
  let url = `https://api.giphy.com/v1/${type}/search?api_key=${GIPHY_API_KEY}&offset=${page}&q=${keyword}&limit=${limit}&rating=g&lang=en`;
  $.get(url, function (data) {
    $(".giphy_div").show();
    $(".giphy_form_btn")
      .removeClass("is-loading")
      .text($(".giphy_form_btn").attr("alt"));
    $(
      ".giphy_form_btn"
    ).prepend(`<svg style="width: 16px; margin-right: 3px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <circle cx="10" cy="10" r="7" />
            <line x1="21" y1="21" x2="15" y2="15" />
        </svg>`);
    $(".giphy_show_more_btn")
      .removeClass("is-loading")
      .text($(".giphy_show_more_btn").attr("alt"));
    $(
      ".giphy_show_more_btn"
    ).prepend(`<svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <polyline points="6 9 12 15 18 9" />
        </svg>`);
    data.data.forEach((item) => {
      let result_div = `<div onclick="use_this_asset('image', '${item.images.original.url}')" class="figure_searched_assets">
              <img src="${item.images.original.url}" alt="${item.title}">
          </div>`;
      $(".giphy_result_holder").append(result_div);
    });
  }).fail(function (e) {
    $(".giphy_form_btn")
      .removeClass("is-loading")
      .text($(".giphy_form_btn").attr("alt"));
    $(
      ".giphy_form_btn"
    ).prepend(`<svg style="width: 16px; margin-right: 3px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <circle cx="10" cy="10" r="7" />
            <line x1="21" y1="21" x2="15" y2="15" />
        </svg>`);
    $(".giphy_show_more_btn")
      .removeClass("is-loading")
      .text($(".giphy_show_more_btn").attr("alt"));
    $(
      ".giphy_show_more_btn"
    ).prepend(`<svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <polyline points="6 9 12 15 18 9" />
        </svg>`);
    statusAlert("Error fetching searched content. Please try again.", "error");
  });
};

$(".giphy_form_btn").on("click touch touchstart", function () {
  $(".result_div").hide();
  $(".result_holder").html("");
  let keyword = $(".giphy_form_input").val();
  let type = $(".giphy_form_type").val();
  if (empty(keyword) == false) {
    $(".giphy_result_holder").html("");
    $(this).addClass("is-loading").text("");
    GIPHY_PAGINATION = 1;
    get_giphy_data(keyword, type, 6, GIPHY_PAGINATION);
  } else {
    statusAlert("Search keyword can't be empty, check and try again.", "error");
  }
});

$(".giphy_form_input").on("keyup", function () {
  let keyword = $(".giphy_form_input").val();
  if (empty(keyword)) {
    $(".giphy_result_holder").html("");
    $(".giphy_div").hide();
  }
});

$(".giphy_show_more_btn").on("click touch touchstart", function () {
  $(this).addClass("is-loading").text("");
  let keyword = $(".giphy_form_input").val();
  let type = $(".giphy_form_type").val();
  GIPHY_PAGINATION = GIPHY_PAGINATION + 10 + 1;
  get_giphy_data(keyword, type, 10, GIPHY_PAGINATION);
});

// FREESOUND
let FREESOUND_PAGINATION = 0;
let get_freesound_data = (keyword, limit, page) => {
  let url = `https://freesound.org/apiv2/search/text/?token=${FREESOUND_API_KEY}&query=${keyword}&format=json&license=attribution&sort=relevance&type=mp3&page_size=${limit}&page=${page}&fields=name,previews,duration,id`;
  $.get(url, function (data) {
    $(".freesound_result_holder").css("column-count", "1");
    $(".freesound_div").show();
    $(".freesound_form_btn")
      .removeClass("is-loading")
      .text($(".freesound_form_btn").attr("alt"));
    $(
      ".freesound_form_btn"
    ).prepend(`<svg style="width: 16px; margin-right: 3px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <circle cx="10" cy="10" r="7" />
            <line x1="21" y1="21" x2="15" y2="15" />
        </svg>`);
    $(".freesound_show_more_btn")
      .removeClass("is-loading")
      .text($(".freesound_show_more_btn").attr("alt"));
    $(
      ".freesound_show_more_btn"
    ).prepend(`<svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <polyline points="6 9 12 15 18 9" />
        </svg>`);
    data.results.forEach((item) => {
      let result_div = `<div class="figure_searched_assets audio_element"> 
              <div><h4>${ucfirst(item.name.split(".")[0]).replace(
                /_/g,
                " "
              )}<span style="float: right; margin-right: 5px;">${convert_to_duration(
        item.duration
      )}</span></h4> </div>
              <div style="margin-top: 10px; display: flex; justify-content: space-between; align-items: center;">
                  <audio class="audio_result_item" id="audio_${item.id}" src="${
        item.previews["preview-hq-mp3"]
      }" alt="${item.name.split(".")[0].replace(/_/g, " ")}"></audio>
                  <img style="width: 45%; height: 20px; object-fit: cover;" src="../my_assets/media/audio_wave.gif"/>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                      <button onclick="audioResultController('${
                        item.id
                      }')" title="Play" style="margin-right: 7px;" class="btn btn-normal editor_btn audio_control_btns audio_control_btn_${
        item.id
      }" onclick="">
                          <svg style="width: 20px; height: 20px;" xmlns="http://www.w3.org/2000/svg" class="module-item-icon" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="var(--white_color)" fill="none" stroke-linecap="round" stroke-linejoin="round">
                              <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                              <path d="M7 4v16l13 -8z" />
                          </svg>
                      </button> 
                      <button class="btn btn-normal editor_btn" onclick="use_this_asset('audio', '${
                        item.previews["preview-hq-mp3"]
                      }')">Choose</button>
                  </div>
              </div>
          </div>`;
      $(".freesound_result_holder").append(result_div);
    });
  }).fail(function (e) {
    $(".freesound_form_btn")
      .removeClass("is-loading")
      .text($(".freesound_form_btn").attr("alt"));
    $(
      ".freesound_form_btn"
    ).prepend(`<svg style="width: 16px; margin-right: 3px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <circle cx="10" cy="10" r="7" />
            <line x1="21" y1="21" x2="15" y2="15" />
        </svg>`);
    $(".freesound_show_more_btn")
      .removeClass("is-loading")
      .text($(".freesound_show_more_btn").attr("alt"));
    $(
      ".freesound_show_more_btn"
    ).prepend(`<svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <polyline points="6 9 12 15 18 9" />
        </svg>`);
    statusAlert("Error fetching searched content. Please try again.", "error");
  });
};

$(".freesound_form_btn").on("click touch touchstart", function () {
  $(".result_div").hide();
  $(".result_holder").html("");
  let keyword = $(".freesound_form_input").val();
  if (empty(keyword) == false) {
    $(".freesound_result_holder").html("");
    $(this).addClass("is-loading").text("");
    FREESOUND_PAGINATION = 1;
    get_freesound_data(keyword, 3, FREESOUND_PAGINATION);
  } else {
    statusAlert("Search keyword can't be empty, check and try again.", "error");
  }
});

$(".freesound_form_input").on("keyup", function () {
  let keyword = $(".freesound_form_input").val();
  if (empty(keyword)) {
    $(".freesound_result_holder").html("");
    $(".freesound_div").hide();
  }
});

$(".freesound_show_more_btn").on("click touch touchstart", function () {
  $(this).addClass("is-loading").text("");
  let keyword = $(".freesound_form_input").val();
  get_freesound_data(keyword, 10, ++FREESOUND_PAGINATION);
});

// SLOGAN
let get_slogan_data = (keyword) => {
  let url = `/remote/get_slogan?token=${token}&keyword=${keyword}`;
  $.get(url, function (data) {
    $(".slogan_div").show();
    $(".slogan_form_btn")
      .removeClass("is-loading")
      .text($(".slogan_form_btn").attr("alt"));
    $(
      ".slogan_form_btn"
    ).prepend(`<svg style="width: 16px; margin-right: 3px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <circle cx="10" cy="10" r="7" />
            <line x1="21" y1="21" x2="15" y2="15" />
        </svg>`);
    $(".slogan_show_more_btn")
      .removeClass("is-loading")
      .text($(".slogan_show_more_btn").attr("alt"));
    $(
      ".slogan_show_more_btn"
    ).prepend(`<svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <polyline points="6 9 12 15 18 9" />
        </svg>`);
    data.data.forEach((item) => {
      let result_div = `<div onclick="use_this_asset('text', '${item}')" class="figure_searched_assets slogan_element"> 
                <div style="display: flex;">
                    <h4 style="margin-left: 5px;">${item}</h4>
                </div>
            </div>`;
      $(".slogan_result_holder").append(result_div);
    });
    setTimeout(() => {
      $(".slogan_result_holder .figure_searched_assets").hide();
      $(".slogan_result_holder .figure_searched_assets:lt(6)").show();
    }, 50);
  }).fail(function (e) {
    $(".slogan_form_btn")
      .removeClass("is-loading")
      .text($(".slogan_form_btn").attr("alt"));
    $(
      ".slogan_form_btn"
    ).prepend(`<svg style="width: 16px; margin-right: 3px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <circle cx="10" cy="10" r="7" />
            <line x1="21" y1="21" x2="15" y2="15" />
        </svg>`);
    $(".slogan_show_more_btn")
      .removeClass("is-loading")
      .text($(".slogan_show_more_btn").attr("alt"));
    $(
      ".slogan_show_more_btn"
    ).prepend(`<svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <polyline points="6 9 12 15 18 9" />
        </svg>`);
    statusAlert("Error fetching searched content. Please try again.", "error");
  });
};

$(".slogan_form_btn").on("click touch touchstart", function () {
  $(".result_div").hide();
  $(".result_holder").html("");
  let keyword = $(".slogan_form_input").val();
  if (empty(keyword) == false) {
    $(".slogan_result_holder").html("");
    $(this).addClass("is-loading").text("");
    get_slogan_data(keyword);
  } else {
    statusAlert("Search keyword can't be empty, check and try again.", "error");
  }
});

$(".slogan_form_input").on("keyup", function () {
  let keyword = $(".slogan_form_input").val();
  if (empty(keyword)) {
    $(".slogan_result_holder").html("");
    $(".slogan_div").hide();
  }
});

$(".slogan_show_more_btn").on("click touch touchstart", function () {
  if ($(".slogan_result_holder .figure_searched_assets:hidden").length < 1) {
    $(".slogan_result_holder .figure_searched_assets").hide();
    $(".slogan_result_holder .figure_searched_assets:lt(6)").show();
  } else {
    $(".slogan_result_holder .figure_searched_assets:hidden:lt(6)").show();
  }
  if ($(".slogan_result_holder .figure_searched_assets:hidden").length < 1) {
    $(this).html(`
            <svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                <polyline points="6 15 12 9 18 15" />
            </svg>
            <span translator="Show less">Show less</span>
        `);
  } else {
    $(this).html(`
            <svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                <polyline points="6 9 12 15 18 9" />
            </svg>
            <span translator="Show more">Show more</span>
        `);
  }
});

// REMOVE IMAGE BACKGROUND
let remove_image_background = (image_url) => {
  let url = `https://api.remove.bg/v1.0/removebg`;
  let post_data = {
    // image_file_b64: '',
    image_url: image_url,
    size: "preview", //auto
    format: "png",
  };
  $.ajaxSetup({
    headers: {
      "X-Api-Key": `${REMOVEBG_API_KEY}`,
      Accept: "application/json",
      contentType: "application/json",
      dataType: "json",
    },
  });
  $.post(url, post_data, function (data) {
    return b64_to_blob(data.data.result_b64);
  }).fail(function (e) {
    statusAlert(
      "Error removing background of image. Please try again.",
      "error"
    );
  });
};

// REMOVE VIDEO BACKGROUND
let remove_video_background = (video_url) => {
  let url = `https://api.unscreen.com/v1.0/videos`;
  let post_data = {
    video_url: video_url,
    format: "mp4",
  };
  $.ajaxSetup({
    headers: {
      "X-Api-Key": `${UNSCREEN_API_KEY}`,
      Accept: "application/json",
      contentType: "application/json",
      dataType: "json",
      crossDomain: true,
      "Access-Control-Allow-Origin": "*",
    },
  });
  $.post(url, post_data, function (data) {}).fail(function (e) {
    statusAlert(
      "Error removing background of video. Please try again.",
      "error"
    );
  });
};

// BASE64 TO BLOB
const b64_to_blob = (b64Data, contentType = "image/png", sliceSize = 512) => {
  const byteCharacters = atob(b64Data);
  const byteArrays = [];
  for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
    const slice = byteCharacters.slice(offset, offset + sliceSize);

    const byteNumbers = new Array(slice.length);
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    byteArrays.push(byteArray);
  }
  const blob = new Blob(byteArrays, { type: contentType });
  return { url: URL.createObjectURL(blob), blob: blob };
};

// MENU CONTROLLERS
$(".blocks_menu_controller").on("click touch touchstart", function () {
  if ($(".blocks_menu aside").css("display") == "none") {
    $(".blocks_menu").removeClass("animate__animated animate__slideOutLeft");
    $(".blocks_menu").addClass("animate__animated animate__slideInLeft");
    $(".blocks_menu_controller").css("visibility", "visible");
    setTimeout(() => {
      $(".blocks_menu aside").show();
      re_renderMoveable();
    }, 0);
    $(this)
      .html(`<svg style="width: 25px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.6" stroke="var(--color)" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <polyline points="15 6 9 12 15 18" />
        </svg>`);
  } else {
    $(".blocks_menu").removeClass("animate__animated animate__slideInLeft");
    $(".blocks_menu").addClass("animate__animated animate__slideOutLeft");
    $(".blocks_menu_controller").css("visibility", "visible");
    setTimeout(() => {
      $(".blocks_menu aside").hide();
      re_renderMoveable();
    }, 900);
    $(this)
      .html(`<svg style="width: 25px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="var(--color)" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <polyline points="9 6 15 12 9 18" />
        </svg>`);
  }
});

$(".options_menu_controller").on("click touch touchstart", function () {
  if ($(".options_menu aside").css("display") == "none") {
    $(".options_menu").removeClass("animate__animated animate__slideOutRight");
    $(".options_menu").addClass("animate__animated animate__slideInRight");
    $(".options_menu_controller").css("visibility", "visible");
    setTimeout(() => {
      $(".options_menu aside").show();
      re_renderMoveable();
    }, 0);
    $(this)
      .html(`<svg style="width: 25px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="var(--color)" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <polyline points="9 6 15 12 9 18" />
        </svg>`);
  } else {
    $(".options_menu").addClass("animate__animated animate__slideInRight");
    $(".options_menu").addClass("animate__animated animate__slideOutRight");
    $(".options_menu_controller").css("visibility", "visible");
    setTimeout(() => {
      $(".options_menu aside").hide();
      re_renderMoveable();
    }, 900);
    $(this)
      .html(`<svg style="width: 25px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.6" stroke="var(--color)" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <polyline points="15 6 9 12 15 18" />
        </svg>`);
  }
});

// CONVERT NUMBER TO SECONDS AND MINUTES
let convert_to_duration = (num) => {
  num = Number(num);
  var minutes = Math.floor(num / 60);
  var seconds = Math.floor(num % 60) > 0 ? Math.floor(num % 60) : 1;
  return minutes + ":" + seconds;
};

// AUDIO RESULT CONTROLLER
let audioResultController = (id) => {
  let = audio_tag = $("#audio_" + id)[0];
  if (audio_tag.paused) {
    $(".audio_result_item").trigger("pause").prop("currentTime", 0);
    $(".audio_control_btns svg").html(
      `<path stroke="none" d="M0 0h24v24H0z" fill="none"/> <path d="M7 4v16l13 -8z" />`
    );
    audio_tag.play();
    $(`.audio_control_btn_${id} svg`).html(
      `<path stroke="none" d="M0 0h24v24H0z" fill="none"/> <rect x="6" y="5" width="4" height="14" rx="1" /> <rect x="14" y="5" width="4" height="14" rx="1" />`
    );
    $(audio_tag).on("ended", function () {
      $(this).trigger("pause").prop("currentTime", 0);
      $(`.audio_control_btn_${id} svg`).html(
        `<path stroke="none" d="M0 0h24v24H0z" fill="none"/> <path d="M7 4v16l13 -8z" />`
      );
    });
  } else {
    audio_tag.pause();
    $(`.audio_control_btn_${id} svg`).html(
      `<path stroke="none" d="M0 0h24v24H0z" fill="none"/> <path d="M7 4v16l13 -8z" />`
    );
  }
};

// PRESENTATION VIDEO CONTROLS
let presenter_video_listeners = (autoplay) => {
  if (presentater_video_listeners === false) {
    $(document).on(
      "click",
      "#presenter_video, .presenter_video_player_btn",
      function (e) {
        let video_tag = $("#presenter_video")[0];
        if (video_tag.paused) {
          video_tag.play();
          $(".presenter_video_player_btn").hide();
        } else {
          video_tag.pause();
          $(".presenter_video_player_btn").show();
        }
      }
    );

    document
      .getElementById("presenter_video")
      .addEventListener("ended", function (e) {
        $(".presenter_video_player_btn").show();
        if (editing !== true) {
          if (
            !empty(
              $("#presenter_block_cover").parent().attr("on_end_action_type")
            )
          ) {
            setTimeout(() => {
              let redirect_type = $("#presenter_block_cover")
                .parent()
                .attr("on_end_action_type");
              let redirect_value = $("#presenter_block_cover")
                .parent()
                .attr("on_end_action_value");

              let new_url = `${window.location.origin}/render/${redirect_value}?track=true`;

              if (redirect_type == "sequence") {
                let url = "https://" + redirect_value.replace(/^.*:\/\//i, "");

                window.location.href = new_url;

                return false;
              } else {
                let url = `../render/${redirect_value}?track=true`;

                window.parent.location.href = redirect_value;

                return false;
              }
            }, 200);
          }
        }
      });

    document
      .getElementById("presenter_video")
      .addEventListener("play", function (e) {
        $(".presenter_video_player_btn").hide();
        if (editing !== true) {
          if (
            !empty(
              $("#presenter_block_cover").parent().attr("on_end_action_type")
            )
          ) {
            $("#presenter_video").removeAttr("loop").prop("loop", false);
          }
        }
      });

    presentater_video_listeners = true;

    if (autoplay) {
      setTimeout(() => {
        $(".presenter_video_player_btn").click();
      }, 200);
    }
  }
};

// GET URL CONTENT
let get_url_content = (url, callback) => {
  $.get(url, function (data) {
    callback(data);
  }).fail(function (e) {
    callback(false);
  });
};

let xml2string = (node) => {
  if (typeof XMLSerializer !== "undefined") {
    var serializer = new XMLSerializer();
    return serializer.serializeToString(node);
  } else if (node.xml) {
    return node.xml;
  }
};

// USE THIS ASSET
let use_this_asset = (type, asset) => {
  switch (type) {
    case "image":
    case "video":
    case "audio":
      if (asset.indexOf(".svg") > -1) {
        // get_url_content(asset, function(svg_string){
        //     if(svg_string == false){
        //         statusAlert("Error encountered while getting asset data.", "error")
        //     }else{
        //         element_customizer("html", "svg", jQuery.trim(xml2string(svg_string)))
        //     }
        // })
        element_customizer("attribute", "src", asset);
      } else {
        element_customizer("attribute", "src", asset);
      }
      break;
    case "textual":
      if (
        $(".active_editor_target_element").attr("active_block_type") == "text"
      ) {
        let transform_value = $(".active_editor_target_element").css(
          "transform"
        );
        $(".active_editor_target_element").remove();
        let block_to_render = `<img style="transform: ${transform_value}; object-fit: contain; width: 150px; height: inherit;" src="${asset}" blocks_is="brick" active_block_type="textual" class="editor_target_element active_editor_target_element"/>`;
        $(".editor_target_element_container").append(block_to_render);
        setTimeout(() => {
          $(".active_editor_target_element").trigger("click");
          re_renderMoveable("customizer", true);
        }, 200);
      } else {
        element_customizer("attribute", "src", asset);
      }
      break;
    case "text":
      element_customizer("text", null, asset);
      break;
  }
};

function parseVideo(url) {
  // - Supported YouTube URL formats:
  //   - http://www.youtube.com/watch?v=My2FRPA3Gf8
  //   - http://youtu.be/My2FRPA3Gf8
  //   - https://youtube.googleapis.com/v/My2FRPA3Gf8
  // - Supported Vimeo URL formats:
  //   - http://vimeo.com/25451551
  //   - http://player.vimeo.com/video/25451551
  // - Also supports relative URLs:
  //   - //player.vimeo.com/video/25451551
  // - DailyMotion
  //   - http://www.dailymotion.com/video/x6ga7eg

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

function getVideoThumbnail(url, cb) {
  // Obtains the video's thumbnail and passed it back to a callback function.
  var videoObj = parseVideo(url);
  if (videoObj.type == "youtube") {
    cb("//img.youtube.com/vi/" + videoObj.id + "/maxresdefault.jpg");
  } else if (videoObj.type == "vimeo") {
    // Requires jQuery
    $.get(
      "http://vimeo.com/api/v2/video/" + videoObj.id + ".json",
      function (data) {
        cb(data[0].thumbnail_large);
      }
    );
  } else if (videoObj.type == "dailymotion") {
    cb("//www.dailymotion.com/thumbnail/video/" + videoObj.id);
  }
}

// ELEMENT CUSTOMIZER
let element_customizer = (type, name, value) => {
  switch (type) {
    case "style":
      if (
        $(".active_editor_target_element").children().prop("tagName") == "svg"
      ) {
        if (name == "border-color" || name == "color") {
          $(".active_editor_target_element svg").css("stroke", value);
        } else {
          $(".active_editor_target_element svg").css(name, value);
        }
      } else {
        if (name == "font-size") {
          $(".textFitted").css("font-size", value);
        }

        if (
          name == "background-color" &&
          $(".active_editor_target_element").attr("active_block_type") ==
            "converse"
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
          ) {
            $(".active_editor_target_element").css(name, value);
          } else {
            $("#editor-wrapper").css(name, value);
          }
        } else {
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
                $(".active_editor_target_element .card_block_cover").css(
                  "background"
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
              $(".active_editor_target_element .card_block_button").css(
                "background",
                "#ffffff"
              );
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
                $(".active_editor_target_element .card_block_button").css(
                  "color",
                  $(".active_editor_target_element .card_block_title").css(
                    "color"
                  )
                );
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

            if (
              $(".active_editor_target_element").attr("active_block_type") ==
              "soundcloud"
            ) {
              if (
                $(".active_editor_target_element .card_block_name").css(
                  "color"
                ) == "rgb(255, 255, 255)"
              ) {
                $(".active_editor_target_element .card_block_audio img").css(
                  "filter",
                  "none"
                );
                $(".active_editor_target_element .card_block_source svg")
                  .css("stroke", "#ffffff")
                  .css("fill", "#ffffff");
              } else {
                $(".active_editor_target_element .card_block_audio img").css(
                  "filter",
                  getFilter(
                    rgbToHex(
                      $(".active_editor_target_element .card_block_name").css(
                        "color"
                      ),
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
    case "text":
      if (
        $(".active_editor_target_element").attr("active_block_type") ==
        "textual"
      ) {
        let transform_value = $(".active_editor_target_element").css(
          "transform"
        );
        $(".active_editor_target_element").remove();
        let block_to_render = `<div style="transform: ${transform_value}; width: 200px; height: inherit; font-size:20px" blocks_is="brick" active_block_type="text" class="editor_target_element active_editor_target_element">${value}</div>`;
        $(".editor_target_element_container").append(block_to_render);
        setTimeout(() => {
          $(".active_editor_target_element").trigger("click");
          re_renderMoveable("customizer", true);
        }, 200);
      } else {
        $(".active_editor_target_element").text(value);
      }
      break;
    case "attribute":
      if (
        $(".active_editor_target_element").attr("active_block_type") == "audio"
      ) {
        $(".active_editor_target_element audio").attr(name, value);
      } else {
        if (value.length > 0) {
          if (
            ["audio", "video", "audio"].includes(
              $(".active_editor_target_element").attr("active_block_type")
            )
          ) {
            let video_height = Number(
              $(".active_editor_target_element")
                .css("height")
                .replace(/px/g, "")
            );
            let video_width = Number(
              $(".active_editor_target_element").css("width").replace(/px/g, "")
            );
            if (!empty(parseVideo(value).type)) {
              let video_element = createIframeVideo(
                value,
                video_width,
                video_height
              );
              $(".active_editor_target_element").remove();
              $(".editor_target_element_container").append(video_element);
            } else {
              if (
                $(".active_editor_target_element").hasClass("isIframeVideo")
              ) {
                let video_element = createIframeVideo(
                  value,
                  video_width,
                  video_height
                );
                $(".active_editor_target_element").remove();
                $(".editor_target_element_container").append(video_element);
              } else {
                $(".active_editor_target_element").attr(name, value);
              }
            }
          } else {
            if (
              $(".active_editor_target_element").attr("active_block_type") ==
                "presenter" &&
              name == "src"
            ) {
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
              if (!empty(parseVideo(value).type)) {
                let video_element = createIframeVideo(
                  value,
                  video_width,
                  video_height
                );
                $(".active_editor_target_element").remove();
                $(".editor_target_element_container").append(video_element);
              } else {
                if (
                  $(".active_editor_target_element").hasClass("isIframeVideo")
                ) {
                  let video_element = createPresenterVideo(
                    value,
                    video_width,
                    video_height
                  );
                  $(".active_editor_target_element").remove();
                  $(".editor_target_element_container").append(video_element);
                } else {
                  $(
                    ".active_editor_target_element .card_block_cover video"
                  ).attr(name, value);
                }
              }
            } else {
              let transform_value = $(".active_editor_target_element").css(
                "transform"
              );
              let active_block_type = $(".active_editor_target_element").attr(
                "active_block_type"
              );
              if (
                $(".active_editor_target_element")
                  .prop("nodeName")
                  .toLowerCase() == "div"
              ) {
                $(".active_editor_target_element").remove();
                block_to_render = `<img style="transform: ${transform_value}; width: 100px; height: inherit;" src="../my_assets/icons/archive.svg" blocks_is="brick" active_block_type="${active_block_type}" class="editor_target_element active_editor_target_element"/>`;
                $(".editor_target_element_container").append(block_to_render);
                setTimeout(() => {
                  $(".active_editor_target_element").trigger("click");
                  re_renderMoveable("customizer", true);
                }, 50);
              }
              $(".active_editor_target_element").attr(name, value);
            }
          }
        }
      }
      break;
    case "property":
      if (value == "true") {
        if (
          $(".active_editor_target_element").attr("active_block_type") ==
          "audio"
        ) {
          $(".active_editor_target_element audio")
            .attr(name, true)
            .prop(name, true);
        } else {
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
      } else {
        if (
          $(".active_editor_target_element").attr("active_block_type") ==
          "audio"
        ) {
          $(".active_editor_target_element audio")
            .removeAttr(name)
            .prop(name, false);
        } else {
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
      switch (name) {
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
              statusAlert(
                "Uh uh! url you entered is invalid, check and correct it.",
                "error"
              );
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
        case "choose_redirect_flow":
          if (value.replace(/\s/g, "").length > 0) {
            url = `../render/${value}?track=true`;

            $(".active_editor_target_element").attr("sequence", value);
            $(".active_editor_target_element").attr("sequence_url", url);
          } else {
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
          setTimeout(() => {
            $(".active_editor_target_element").trigger("click");
            re_renderMoveable("customizer", true);
          }, 200);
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
              let transform_array = $(editableElements)
                .css("transform")
                .match(/-?[\d\.]+/g);
              if (empty(transform_array)) {
                $(editableElements).css("transform", `scale(${zoom_level})`);
              } else {
                if (
                  empty($(editableElements).attr("transformation")) === false
                ) {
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
    default:
      $(".active_editor_target_element").css(name, value);
      break;
  }
  if (name != "animation") {
    setTimeout(() => {
      re_renderMoveable("customizer", true);
    }, 100);
  }

  autoSaveChanges();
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

// RENDER EDIT MENU OPTIONS
if (editing === true) {
  $(document).on(
    "click touch touchstart",
    ".editor_target_element",
    function (e) {
      e.stopPropagation();
      $(".options_menu aside").css("display") == "none"
        ? $(".options_menu_controller").trigger("click")
        : "";
      $(".editor_target_element").removeClass("active_editor_target_element");
      $(this).addClass("active_editor_target_element");
      empty($(this).attr("active_block_type"))
        ? ""
        : $(".activeElementType").text(
            $(this).attr("active_block_type").replace(/_/g, " ")
          );
      empty($(this).attr("active_block_type"))
        ? ""
        : $($(".activeElementType")[0]).text(
            ucwords($(this).attr("active_block_type").replace(/_/g, " "))
          );
      $(".block_edit_menu").hide();
      $("[" + $(this).attr("active_block_type") + "_menu]").show();

      re_renderMoveable(`${$(this).attr("active_block_type")}`, true);
      render_system_assets(`${$(this).attr("active_block_type")}`);

      $(".moveable-control-box").show();

      if (document.getElementById("presenter_video")) {
        presenter_video_listeners(true);
      }

      setHistory();
      autoSaveChanges();
    }
  );
}

// ANY CLICK OUTSIDE THE EDITABLE ELEMENT
if (editing === true) {
  $(".editor_wrapper_region").on("click touch touchstart", function (e) {
    e.preventDefault();
    $(".editor_target_element").removeClass("active_editor_target_element");
    $(".editor_target_element:eq(0)").addClass("active_editor_target_element");
    $(".activeElementType").text("board");
    $($(".activeElementType")[0]).text("Board");
    $(".block_edit_menu").hide();
    $("[board_menu]").show();
    $(".options_menu aside").css("display") == "none"
      ? $(".options_menu_controller").trigger("click")
      : "";

    $(".custom_color_picker").removeClass("active_edit_hover");
    $(".picker_holder").hide();
    $("[history_type='drop-shadow']").prop("checked", false);
    $(".drop_shadow_color_controller").hide();

    setTimeout(() => {
      if (
        $("#outside_editor_target").hasClass("active_editor_target_element") ===
        true
      ) {
        if (
          $(".editor_target_element_container .editor_target_element").hasClass(
            "active_editor_target_element"
          ) === false
        ) {
          $(".moveable-control-box").hide();
        }
      }
    }, 200);
  });

  $(
    ".editor_wrapper_region, .options_menu_controller, .blocks_menu_controller"
  ).on("click touch touchstart", function (e) {
    re_renderMoveable("board", true);
  });
}

if (editing === true) {
  $(".editor_zoom_controller").on("click touch touchstart", function (e) {
    e.stopPropagation();
  });
}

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

// BLOCK DRAG AND DROP
let active_dragged_block;
let active_dragged_block_type;
$(".module-item").on("dragstart", function (e) {
  active_dragged_block = $(e.target).attr("block_type");
  active_dragged_block_type = "block";
});

if (editing === true) {
  $("#editor-wrapper").on("dragover", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (empty(active_dragged_block) == false) {
      $(this).addClass("drag_in_dropzone");
    }
  });

  $("#editor-wrapper").on("dragleave", function (e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).removeClass("drag_in_dropzone");
  });

  $("#editor-wrapper").on("drop", function () {
    // $($("["+active_dragged_block_type+"_type='"+active_dragged_block+"']")[0]).trigger("click")
    $(this).removeClass("drag_in_dropzone");
    active_dragged_block = null;
  });

  // Insert Function
  let editor_layout_value_container = _x("p-layout-value-container");
  editor_layout_value_container.style.display = "none";
  let editor_layout_width = _x("layout-width");
  let editor_layout_height = _x("layout-height");
  editor_layout_height.style.visibility = "none";

  editor_layout_width.value = "360";
  editor_layout_height.value = "620";

  [editor_layout_height, editor_layout_width].forEach((el) => {
    el.focusout = () => {
      if (Number(el.value) > 650) {
        setEditorSize(650, 650);
      } else if (Number(el.value) < 480) {
        setEditorSize(480, 480);
      } else {
        setEditorSize(
          Number(editor_layout_height.value),
          Number(editor_layout_width.value)
        );
      }
    };
  });
  function setEditorSize(height, width, type) {
    // Get the editor button and give it styling
    let editorWrapper = document.getElementById("editor-wrapper");
    editorWrapper.style.height = `${height}px`;
    editorWrapper.style.width = `${width}px`;

    editor_layout_width.value = width;
    editor_layout_height.value = height;
  }
  // function _x(x) {
  //   return document.getElementById(x);
  // }
  // End of Insert function

  // RENDER EDIT BLOCK
  $(".module-item").on("click touch touchstart", function () {
    // $(".options_menu aside").css("display") == "none"? $(".options_menu_controller").trigger("click") : "";
    let block_to_render;
    let block_type = $(this).attr("block_type");
    switch (block_type) {
      // Insert codes

      case "set_portrait":
        setEditorSize(620, 360, "portrait");
        editor_layout_value_container.style.display = "none";
        break;
      case "set_landscape":
        setEditorSize(480, 620, "landscape");
        editor_layout_value_container.style.display = "none";

        break;

      case "set_custom":
        editor_layout_value_container.style.display = "block";

        setEditorSize(
          Number(editor_layout_height.value),
          Number(editor_layout_width.value)
        );
        break;
      // End of Insert Codes
      // BRICK BLOCKS
      case "text":
        block_to_render = `<div style="width: 200px; height: inherit; font-size:20px" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">Add Text Here</div>`;
        break;
      case "image":
        block_to_render = `<img style="background: var(--main_bg_color); object-fit: unset; width: 150px; height: inherit;" src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixid=MXwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "video":
        block_to_render = `<video preload="metadata" playsinline autoplay loop style="background: var(--main_bg_color); object-fit: contain; width: 250px; height: inherit;" src="https://player.vimeo.com/external/174003295.hd.mp4?s=916f7f591e1621e22bcbe66abc868e45d774a6a9&profile_id=169&oauth2_token_id=57447761" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "shape":
        block_to_render = `<img style="object-fit: unset; width: 100px; height: inherit;" src="../my_assets/shapes/basic_03.0604d26e.svg" blocks_is="brick" active_block_type="shape" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "button":
        block_to_render = `<button style="color: #ffffff; background: #3CA7FF; border-radius: 2px; cursor: pointer; line-height: normal; padding: 5px 20px; border: none; width: 150px; height: 45px; font-size: 20px; font-weight: 400; letter-spacing: 0.13px; object-fit: cover;" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">Buy now</button>`;
        break;
      case "emoji":
        block_to_render = `<img style="width: 80px; height: inherit;" src="../my_assets/emojis/smiley1f60f.png" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "giphy":
        block_to_render = `<img style="width: 150px; height: inherit;" src="https://media.giphy.com/media/eevfPxSmGYu6k/giphy.gif" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "sticker":
        block_to_render = `<img style="width: 120px; height: inherit;" src="../my_assets/stickers/glitters.png" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "gesture":
        block_to_render = `<img style="width: 120px; height: inherit;" src="../my_assets/gestures/djhfdjhfjdhf.png" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "blob":
        block_to_render = `<img style="width: 100px; height: inherit;" src="../my_assets/blobs/sdhsjddhjsfh.svg" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "icon":
        block_to_render = `<img style="width: 100px; height: inherit;" src="../my_assets/icons/archive.svg" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "illustration":
        block_to_render = `<img style="width: 100px; height: inherit;" src="../my_assets/illustrations/fashion1613844027959298.svg" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "frame":
        block_to_render = `<img style="width: 200px; height: inherit;" src="../my_assets/frames/sdghsgdhsgd.svg" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "logo":
        block_to_render = `<img style="width: 100px; height: inherit;" src="../my_assets/logos/logo16138500781057.svg" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "pattern":
        block_to_render = `<img style="width: 100px; height: inherit;" src="../my_assets/patterns/1.svg" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "people":
        block_to_render = `<img style="width: 100px; height: inherit;" src="../my_assets/people/1.png" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "product":
        block_to_render = `<img style="width: 100px; height: inherit;" src="../my_assets/products/7.png" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "scribble":
        block_to_render = `<img style="width: 100px; height: inherit;" src="../my_assets/scribbles/scribbles_16137760056400.svg" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "animoji":
        block_to_render = `<img object-fit: contain; style="width: 100px; height: inherit;" src="../my_assets/animojis/2294_v9gou58f95fvxtzRcwiev0PQ7qOfTH0R.gif" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element"/>`;
        break;
      case "slogan":
        block_to_render = `<div style="width: 250px; height: inherit; font-size:18px" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">One Fashion is better than two of something else.</div>`;
        break;
      case "audio":
        block_to_render = `<div id="audio_elem_container" style="width: 250px; height: 50px;" blocks_is="brick" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">
                    <img style="width: inherit; height: inherit; object-fit: cover;" src="../my_assets/media/audio_wave.gif"/>
                    <audio autoplay loop id="audio_elem_main" style="display:none" src="https://freesound.org/data/previews/424/424238_757812-hq.mp3"></audio>    
                </div>`;
        break;

      //CARD BLOCKS
      case "coffee":
        block_to_render = `<div blocks_is="card" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">
                    <div class="card_block_cover" style="background: #ffdd00; color: #0d0c23;">
                        <div class="card_block_header">
                            <div class="card_block_person" style="padding-top: 2px; display: flex; justify-content: center; width: 100%;">
                                <div class="card_block_bio" style="width: 100%; padding: 0px;">
                                    <div class="card_block_title" style="margin: 0px; padding: 0px; color: inherit; font-weight: 500; font-size: 15px; text-align: center;">Nicoli Domenico is a Backend Developer | iOS developer | Founder @DevGenius.</div>
                                    <div style="margin-top: 12px; display: flex; justify-content: center; align-items: center; color: inherit" class="card_block_button">
                                        <img style="width: 12px; margin-right: 10px; object-fit: cover;" src="https://logo.clearbit.com/buymeacoffee.com"/>
                                        <span style="font-weight: 500;">Buy me a coffee</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
        break;
      case "twitter":
        block_to_render = `<div blocks_is="card" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">
                    <div class="card_block_cover" style="background: #ffffff; color: #2c313f;">
                        <div class="card_block_header">
                            <div class="card_block_person">
                                <div class="card_block_avatar" style="border-radius: 3px;">
                                    <img src="https://pbs.twimg.com/profile_images/1364491704817098753/V22-Luf7_200x200.jpg"/>
                                </div>
                                <div class="card_block_bio" style="margin-top: -3px;">
                                    <div class="card_block_name" style="margin-bottom: -2px; color: inherit">Elon Musk</div>
                                    <div class="card_block_username" style="font-size: 12px; color: inherit">@elonmusk</div>
                                </div>
                            </div>
                            <div class="card_block_source" style="margin-top: -7px;">
                                <svg style="width: 23px; height: 23px;" xmlns="http://www.w3.org/2000/svg" class="module-item-icon" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#1da1f2" fill="#1da1f2" stroke-linecap="round" stroke-linejoin="round">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                    <path d="M22 4.01c-1 .49 -1.98 .689 -3 .99c-1.121 -1.265 -2.783 -1.335 -4.38 -.737s-2.643 2.06 -2.62 3.737v1c-3.245 .083 -6.135 -1.395 -8 -4c0 0 -4.182 7.433 4 11c-1.872 1.247 -3.739 2.088 -6 2c3.308 1.803 6.913 2.423 10.034 1.517c3.58 -1.04 6.522 -3.723 7.651 -7.742a13.84 13.84 0 0 0 .497 -3.753c-.002 -.249 1.51 -2.772 1.818 -4.013z" />
                                </svg>
                            </div>
                        </div>
                        <div class="card_block_title" style="margin-top: 7px; padding:0px; padding-bottom: 3px; color: inherit">If major Dogecoin holders sell most of their coins, it will get my full support. Too much concentration is the only real issue imo.</div>
                        <div style="display: flex; justify-content: flex-end;">
                            <div class="card_block_date" style="color: inherit; font-size: 12px; padding: 7px 6px 4px">02-03-2021 06:29:03</div>
                        </div>
                    </div>
                </div>`;
        break;
      case "youtube":
        block_to_render = `<div blocks_is="card" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">
                    <div class="card_block_cover" style="background: #ffffff; color: #2c313f; padding: 0px;">
                        <div class="card_block_video">
                            <video preload="metadata" playsinline autoplay loop poster="https://images.pexels.com/videos/853800/free-video-853800.jpg?auto=compress&cs=tinysrgb&dpr=1&w=500" src="https://player.vimeo.com/external/174003295.hd.mp4?s=916f7f591e1621e22bcbe66abc868e45d774a6a9&profile_id=169&oauth2_token_id=57447761"></video>
                        </div>
                        <div class="card_block_source" style="position: absolute; right: 5px; top: 10px;">
                            <img style="width: 40px; height: auto; object-fit: contain;" src="https://cdn.freebiesupply.com/logos/large/2x/youtube-logo-png-transparent.png"/>
                        </div>
                        <div style="padding: 10px 5px;">
                            <div class="card_block_person">
                                <div class="card_block_avatar" style="min-width: 13%; border-radius: 5px; background: #ff0000;">
                                    <svg style="width: 20px; height: 20px;" xmlns="http://www.w3.org/2000/svg" class="module-item-icon" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="#ff0000" stroke-linecap="round" stroke-linejoin="round">
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                        <path d="M7 4v16l13 -8z" />
                                    </svg>
                                </div>
                                <div class="card_block_bio" style="padding-left: 5px;">
                                    <div class="card_block_name" style="font-size: 15px; margin-top: -5px;">My fashion and myself</div>
                                    <div class="card_block_username" style="font-size: 12px;">Fashionista</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
        break;
      case "patreon":
        block_to_render = `<div blocks_is="card" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">
                    <div class="card_block_cover" style="background: #ec1e26; color: #ffffff">
                        <div class="card_block_header" style="margin-top: 0px;">
                            <div class="card_block_person" style="padding-top: 0px; display: flex; justify-content: center; width: 100%;">
                                <div class="card_block_bio" style="width: 100%; padding: 0px;">
                                    <div class="card_block_title" style="margin-top: 0px; color: inherit; font-weight: 500; font-size: 15px; text-align: center;">Joe Budden is creating the Joe Budden Network | Patreon</div>
                                    <div style="margin-top: 10px; display: flex; justify-content: center; align-items: center; color: #ec1e26" class="card_block_button">
                                        <img style="width: 16px; margin-right: 10px; object-fit: scale-down;" src="https://seeklogo.com/images/P/patreon-logo-93191455CE-seeklogo.com.png"/>
                                        <span style="font-weight: 500;">Become a patron</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
        break;
      case "paypal":
        block_to_render = `<div blocks_is="card" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">
                    <div class="card_block_cover" style="background: #095ecc; color: #ffffff">
                        <div class="card_block_header" style="margin-top: 0px;">
                            <div class="card_block_person" style="padding-top: 3px; display: flex; justify-content: center; width: 100%;">
                                <div class="card_block_bio" style="width: 100%; padding: 0px;">
                                    <div class="card_block_title" style="line-height: 10px; margin-top: 0px; color: inherit; font-weight: 500; font-size: 14px; text-align: center;">Click To Pay David Suess</div>
                                    <div style="margin-top: 11px; display: flex; justify-content: center; align-items: center; color: #095ecc;" class="card_block_button">
                                        <span style="font-weight: 500; font-size: 14px;">Pay With</span>
                                        <img style="width: 60px; margin-left: 10px; object-fit: cover;" src="https://www.paypalobjects.com/images/shared/paypal-logo-129x32.svg"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
        break;
      case "soundcloud":
        block_to_render = `<div blocks_is="card" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">
                    <div class="card_block_cover" style="background: #ffffff; color: #2c313f; width: 100%;">
                        <div class="card_block_header">
                            <div class="card_block_person">
                                <div class="card_block_avatar" style="border-radius: 3px;">
                                    <img src="https://i1.sndcdn.com/artworks-LAuX2dSh9MM1-0-t500x500.jpg"/>
                                </div>
                                <div class="card_block_bio">
                                    <div class="card_block_name" style="color: inherit; padding-bottom: 0px; margin-top: -2px;">No More Parties</div>
                                    <div class="card_block_username" style="color: inherit; margin-top: -2px;">Coi Leray</div>
                                </div>
                            </div>
                            <div class="card_block_source">
                                <svg style="width: 25px; height: 25px; margin-top: -8px" xmlns="http://www.w3.org/2000/svg" class="module-item-icon" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ff5500" fill="#ff5500" stroke-linecap="round" stroke-linejoin="round">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                    <path d="M17 11h1c1.38 0 3 1.274 3 3c0 1.657 -1.5 3 -3 3l-6 0v-10c3 0 4.5 1.5 5 4z" />
                                    <line x1="9" y1="8" x2="9" y2="17" />
                                    <line x1="6" y1="17" x2="6" y2="10" />
                                    <line x1="3" y1="16" x2="3" y2="14" />
                                </svg>
                            </div>
                        </div>
                        <div class="card_block_audio">
                            <img src="../my_assets/media/audio_wave.gif">
                            <audio autoplay loop style="display:none" src="https://freesound.org/data/previews/424/424238_757812-hq.mp3"></audio>    
                        </div>
                    </div>
                </div>`;
        break;
      case "blog":
        block_to_render = `<div blocks_is="card" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">
                    <div class="card_block_cover" style="background: #ffffff; color: #2c313f;">
                        <div class="card_block_person" style="padding-top: 2px;">
                            <div class="card_block_bio">
                                <div class="card_block_source">
                                    <img style="width: 150px; height: 30px; object-fit: contain; object-position: left;" src="https://techcrunch.com/wp-content/themes/techcrunch-2017/images/logo-json-ld.png"/>
                                </div>
                            </div>
                        </div>
                        <div class="card_block_title" style="margin-top:5px; padding-top: 0px; color: inherit">Amazon issues rare apology in India over drama series Tandav.</div>
                        <div style="display: flex; justify-content: flex-end;">
                            <div class="card_block_date" style="color: inherit; font-size: 12px; padding: 5px 6px 7px">02-03-2021 06:29:48</div>
                        </div>
                    </div>
                </div>`;
        break;
      case "website":
        block_to_render = `<div blocks_is="card" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">
                    <div class="card_block_cover" style="background: #ffffff; color: #2c313f;">
                        <div class="card_block_title" style="margin-top: 0px; color: inherit; font-weight: 400; font-size: 15px; text-align: left; padding: 0px 5px 5px;">Cregital - Brand Identity, User Experience Design & Web Development</div>
                        <div class="card_block_header" style="background: rgb(0 0 0 / 10%); padding: 5px; border-radius: 3px; margin-top: 5px;">
                            <div class="card_block_person">
                                <div class="card_block_avatar" style="border-radius: 3px;">
                                    <img style="object-fit: contain;" src="https://logo.clearbit.com/cregital.com"/>
                                </div>
                                <div class="card_block_bio">
                                    <div class="card_block_name" style="font-size: 15px; color: inherit; padding-bottom: 0px; margin-top: -2px;">Cregital</div>
                                    <div class="card_block_username" style="color: inherit; margin-top: -2px; font-weight: 400; font-size: 12px;">https://cregital.com</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
        break;
      case "amazon":
      case "shopify":
        block_to_render = `<div blocks_is="card" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">
                    <div class="card_block_cover" style="background: #7963a6; color: #ffffff">
                        <div class="card_block_video" style="padding-top: 10px; padding-bottom: 10px; border-radius: 5px; display: flex; justify-content: center; align-items: center;">
                            <img style="width: 180px;" src="https://www.cleanandclear.com/sites/cleanandclear_us/files/product-images/720x860-continuous-control-acne-scrub.png"/>
                        </div>
                        <div class="card_block_source card_block_source_float" style="border-radius: 100px; width: auto; top: 15px; right: 15px; background: rgb(0 0 0 / 40%) !important">
                            <span class="card_block_ticker" style="font-size: 15px; padding: 0px 10px">25% Off</span>
                        </div>
                        <div class="card_block_header">
                            <div class="card_block_person" style="padding-bottom: 8px; display: flex; justify-content: center;width: 100%;">
                                <div class="card_block_bio">
                                    <div class="card_block_name" style="color: inherit; font-weight: 500; text-align: center; font-size: 16px;">Acne Cleanser Cream</div>
                                    <div class="card_block_username" style="font-size: 15px; color: inherit; text-align: center; font-weight: 400; padding-top: 2px;">$30.00</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
        break;

      // ENGAGE BLOCKS
      case "inquiry":
        block_to_render = `<div blocks_is="engage" active_block_type="${block_type}" class="editor_target_element active_editor_target_element" style="background: #ffffff">
                    <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px;">
                        <div class="card_block_title" style="margin: 0px 0px 12px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Ask us about any worries or questions that you have.</div>
                        <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                            <input data_name="name" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Full name" type="text">
                            <input data_name="email" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Email address" type="email">
                            <input data_name="phone" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Phone number" type="text">
                            <textarea data_name="note" rows="3" style="padding: 10px !important; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Leave a note"></textarea>
                            <button class="btn btn-normal engage_data_submit" type="button" style="background: #006aff; margin-bottom: 0px !important; width: 100%; display: flex; justify-content: center; align-items: center; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 300 !important; border: none; line-height: normal;">
                                <span style="font-weight: 500; color: #ffffff;">Send Inquiry</span>
                            </button>
                        </form>
                    </div>
                </div>`;
        break;
      case "contact_us":
        block_to_render = `<div blocks_is="engage" active_block_type="${block_type}" class="editor_target_element active_editor_target_element" style="background: #ffffff">
                    <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px;">
                        <div class="card_block_title" style="margin: 0px 0px 12px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">You can send us an email message in just few seconds.</div>
                        <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                            <input style="display:none" data_name="recipient" type="hidden">
                            <input data_name="name" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Full name" type="text">
                            <input data_name="email" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Email address" type="email">
                            <textarea data_name="message" rows="3" style="padding: 10px !important; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Your message here..."></textarea>
                            <button class="btn btn-normal engage_data_submit" type="button" style="background: #006aff; margin-bottom: 0px !important; width: 100%; display: flex; justify-content: center; align-items: center; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 300 !important; border: none; line-height: normal;">
                                <span style="font-weight: 500; color: #ffffff;">Send Message</span>
                            </button>
                        </form>
                    </div>
                </div>`;
        break;
      case "callback":
        block_to_render = `<div blocks_is="engage" active_block_type="${block_type}" class="editor_target_element active_editor_target_element" style="background: #ffffff">
                    <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px;">
                        <div class="card_block_title" style="margin: 0px 0px 12px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Please fill in the form below with free times to receive a call.</div>
                        <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                            <input style="display:none" data_name="recipient" type="hidden">
                            <input data_name="name" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Full name" type="text">
                            <input data_name="phone" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Phone number" type="text">
                            <textarea data_name="note" rows="3" style="padding: 10px !important; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Please write the reason for the call back here?"></textarea>
                            <button class="btn btn-normal engage_data_submit" type="button" style="background: #006aff; margin-bottom: 0px !important; width: 100%; display: flex; justify-content: center; align-items: center; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 300 !important; border: none; line-height: normal;">
                                <span style="font-weight: 500; color: #ffffff;">Call Me Back</span>
                            </button>
                        </form>
                    </div>
                </div>`;
        break;
      case "survey":
        block_to_render = `<div blocks_is="engage" active_block_type="${block_type}" class="editor_target_element active_editor_target_element" style="background: #ffffff">
                    <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px;">
                        <div class="card_block_title" style="margin: 0px 0px 12px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Which of the following wild animal is the biggest in size?</div>
                        <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                            <input data_name="email" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Email address" type="email">
                            <input data_name="phone" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Phone number" type="text">
                            <div class="survey_answer_grid" data_name="choice" id="i_survey_options">
                                <div class="answer_single">
                                    <div class="answer_badge">A</div>
                                    <div class="answer_text">Monkey</div>
                                </div>
                                <div class="answer_single">
                                    <div class="answer_badge">B</div>
                                    <div class="answer_text">Leopard</div>
                                </div>
                                <div class="answer_single">
                                    <div class="answer_badge">C</div>
                                    <div class="answer_text">Elephant</div>
                                </div>
                                <div class="answer_single">
                                    <div class="answer_badge">D</div>
                                    <div class="answer_text">Kangaroo</div>
                                </div>
                            </div>
                            <button class="btn btn-normal engage_data_submit" type="button" style="background: #006aff; margin-bottom: 0px !important; width: 100%; display: flex; justify-content: center; align-items: center; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 300 !important; border: none; line-height: normal;">
                                <span style="font-weight: 500; color: #ffffff;">Submit Answer</span>
                            </button>
                        </form>
                    </div>
                </div>`;

        // Get and genderate options

        break;
      case "rating":
        block_to_render = `<div blocks_is="engage" active_block_type="${block_type}" class="editor_target_element active_editor_target_element" style="background: #ffffff">
                    <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px;">
                        <div class="card_block_title" style="margin: 0px 0px 11px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Speak your mind and make us work better, rate our service.</div>
                        <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                            <div class="rating_grid" data_name="star">
                                <div class="rating_star" title="Poor">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-star" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                        <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z" />
                                    </svg>
                                </div>
                                <div class="rating_star" title="Fair">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-star" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                        <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z" />
                                    </svg>
                                </div>
                                <div class="rating_star" title="Good">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-star" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                        <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z" />
                                    </svg>
                                </div>
                                <div class="rating_star" title="Awesome">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-star" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                        <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z" />
                                    </svg>
                                </div>
                                <div class="rating_star" title="Excellent">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-star" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                        <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z" />
                                    </svg>
                                </div>
                            </div>
                            <input data_name="email" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Email address" type="email">
                            <input data_name="phone" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Phone number" type="text">
                            <textarea data_name="review" rows="3" style="padding: 10px !important; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Leave a review"></textarea>
                            <button class="btn btn-normal engage_data_submit" type="button" style="background: #006aff; margin-bottom: 0px !important; width: 100%; display: flex; justify-content: center; align-items: center; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 300 !important; border: none; line-height: normal;">
                                <span style="font-weight: 500; color: #ffffff;">Submit Rating</span>
                            </button>
                        </form>
                    </div>
                </div>`;
        break;
      case "social":
        block_to_render = `<div blocks_is="engage" active_block_type="${block_type}" class="editor_target_element active_editor_target_element" style="background: #ffffff">
                    <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px;">
                        <div class="card_block_title" style="margin: 0px 0px 11px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Follow us on your favourite social media channels.</div>
                        <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                            <div class="social_grid">
                                <div class="social_media_handle" data_name="facebook" title="Facebook">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-brand-facebook" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                        <path d="M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3" />
                                    </svg>
                                </div>
                                <div class="social_media_handle" data_name="twitter" title="Twitter">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-brand-facebook" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                        <path d="M22 4.01c-1 .49 -1.98 .689 -3 .99c-1.121 -1.265 -2.783 -1.335 -4.38 -.737s-2.643 2.06 -2.62 3.737v1c-3.245 .083 -6.135 -1.395 -8 -4c0 0 -4.182 7.433 4 11c-1.872 1.247 -3.739 2.088 -6 2c3.308 1.803 6.913 2.423 10.034 1.517c3.58 -1.04 6.522 -3.723 7.651 -7.742a13.84 13.84 0 0 0 .497 -3.753c-.002 -.249 1.51 -2.772 1.818 -4.013z" />
                                    </svg>
                                </div>
                                <div class="social_media_handle"data_name="instagram"  title="Instagram">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-brand-facebook" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                        <rect x="4" y="4" width="16" height="16" rx="4" />
                                        <circle cx="12" cy="12" r="3" />
                                        <line x1="16.5" y1="7.5" x2="16.5" y2="7.501" />
                                    </svg>
                                </div>
                                <div class="social_media_handle" data_name="linkedin" title="LinkedIn">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-brand-facebook" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                        <rect x="4" y="4" width="16" height="16" rx="2" />
                                        <line x1="8" y1="11" x2="8" y2="16" />
                                        <line x1="8" y1="8" x2="8" y2="8.01" />
                                        <line x1="12" y1="16" x2="12" y2="11" />
                                        <path d="M16 16v-3a2 2 0 0 0 -4 0" />
                                    </svg>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>`;
        break;
      case "question":
        block_to_render = `<div blocks_is="engage" active_block_type="${block_type}" class="editor_target_element active_editor_target_element" style="background: #ffffff">
                    <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px;">
                        <div class="card_block_title" style="margin: 0px 0px 12px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px; text-align: center;">What are your tips for taking care of your mental health?</div>
                        <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                            <input data_name="email" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Email address" type="email">
                            <input data_name="phone" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Phone number" type="text">
                            <textarea data_name="answer" rows="3" style="background: rgb(0 0 0 / 5%) !important; padding: 10px !important; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Type your response here..."></textarea>
                            <button class="btn btn-normal engage_data_submit" type="button" style="background: #006aff; margin-bottom: 0px !important; width: 100%; display: flex; justify-content: center; align-items: center; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 300 !important; border: none; line-height: normal;">
                                <span style="font-weight: 500; color: #ffffff;">Submit Answer</span>
                            </button>
                        </form>
                    </div>
                </div>`;
        break;
      case "presenter":
        if (document.getElementById("presenter_video")) {
          statusAlert(
            "Uh uh! sorry you can't have multiple presenter modules active.",
            "error"
          );
        } else {
          block_to_render = `<div blocks_is="engage" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">
                        <div class="card_block_cover" id="presenter_block_cover" style="background: transparent; color: #2c313f; padding: 0px; width: 360px; height: 620px; border-radius: 3px;">
                            <div class="card_block_video" style="height: 100%; border-radius: inherit;">
                                <video preload="metadata" playsinline id="presenter_video" autoplay fit="true" disablepictureinpicture controlslist="nodownload nofullscreen" loop src="https://cdn.bannersnack.com/files/d4bd6cdd23c08e2dfd2d871f85078199"></video>
                            </div>
                        </div>
                        <div class="presenter_video_player_btn">
                            <svg style="width: 45px; height: auto" xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-player-play" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                <path d="M7 4v16l13 -8z" />
                            </svg>
                        </div>
                    </div>`;
        }
        break;
      case "chat":
        block_to_render = `<button style="color: #ffffff; background: #006aff; border-radius: 2px; cursor: pointer; line-height: normal; padding: 5px 20px; border: none; width: 180px; height: 45px; font-size: 18px; font-weight: 400; letter-spacing: 0.13px; object-fit: cover;" blocks_is="engage" active_block_type="${block_type}" class="editor_target_element active_editor_target_element">Chat with us</button>`;
        break;
      case "conversation":
        block_to_render = `<div blocks_is="engage" active_block_type="${block_type}" id="converse_block" class="editor_target_element active_editor_target_element" style="border-radius: 3px; background: #ffffff">
                    <div class="card_block_cover" style="min-width: 290px; background: transparent; width: 100%; padding: 15px;">
                        <div class="card_block_title" style="margin: 0px 0px 11px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Have more to say and want to talk more? start a conversation with us.</div>
                        <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                            <div class="social_grid">
                                <div onclick="startVideoCall()" style="display: block; text-align: center; height: auto; padding: 5px 0px;" class="social_media_handle converse_btn agora_inactive_btn" data_name="video" title="Make video call">
                                    <div>
                                        <svg style="width: 28px; height: auto;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                            <path d="M15 10l4.553 -2.276a1 1 0 0 1 1.447 .894v6.764a1 1 0 0 1 -1.447 .894l-4.553 -2.276v-4z" />
                                            <rect x="3" y="6" width="12" height="12" rx="2" />
                                        </svg>
                                    </div>
                                    <div>
                                        <span style="color: #ffffff; padding: 0; font-size: 13px;">Video</span>
                                    </div>
                                </div>
                                <div onclick="startAudioCall()" style="display: none; text-align: center; height: auto; padding: 5px 0px;" class="social_media_handle converse_btn agora_inactive_btn" data_name="audio" title="Make audio call">
                                    <div>
                                        <svg style="width: 28px; height: auto;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                            <rect x="9" y="2" width="6" height="11" rx="3" />
                                            <path d="M5 10a7 7 0 0 0 14 0" />
                                            <line x1="8" y1="21" x2="16" y2="21" />
                                            <line x1="12" y1="17" x2="12" y2="21" />
                                        </svg>
                                    </div>
                                    <div>
                                        <span style="color: #ffffff; padding: 0; font-size: 13px;">Audio</span>
                                    </div>
                                </div>
                                <div onclick="openChatConverse(true)" style="display: none; text-align: center; height: auto; padding: 5px 0px;" class="social_media_handle converse_btn agora_inactive_btn" data_name="live_chat" title="Start live chat">
                                    <div>
                                        <svg style="width: 28px; height: auto;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                            <path d="M4 21v-13a3 3 0 0 1 3 -3h10a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3h-9l-4 4" />
                                            <line x1="8" y1="9" x2="16" y2="9" />
                                            <line x1="8" y1="13" x2="14" y2="13" />
                                        </svg>
                                    </div>
                                    <div>
                                        <span style="color: #ffffff; padding: 0; font-size: 13px;">Chat</span>
                                    </div>
                                </div>
                                <div onclick="openLivePhoneCall()" style="display: block; text-align: center; height: auto; padding: 5px 0px;" class="social_media_handle converse_btn twilio_inactive_btn" data_name="phone_call" title="Make phone call">
                                    <input style="display:none" data_name="phone_call_recipient" type="hidden">
                                    <div>
                                        <svg style="width: 28px; height: auto;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                            <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />
                                        </svg>
                                    </div>
                                    <div>
                                        <span style="color: #ffffff; padding: 0; font-size: 13px;">Call</span>
                                    </div>
                                </div>
                                <div onclick="openLiveSMS()" style="display: block; text-align: center; height: auto; padding: 5px 0px;" class="social_media_handle converse_btn twilio_inactive_btn" data_name="sms" title="Send instant SMS">
                                    <input style="display:none" data_name="sms_recipient" type="hidden">
                                    <div>
                                        <svg style="width: 28px; height: auto;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                            <path d="M3 20l1.3 -3.9a9 8 0 1 1 3.4 2.9l-4.7 1" />
                                            <line x1="12" y1="12" x2="12" y2="12.01" />
                                            <line x1="8" y1="12" x2="8" y2="12.01" />
                                            <line x1="16" y1="12" x2="16" y2="12.01" />
                                        </svg>
                                    </div>
                                    <div>
                                        <span style="color: #ffffff; padding: 0; font-size: 13px;">SMS</span>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>`;
        break;
      case "feedback":
        block_to_render = `<div blocks_is="engage" active_block_type="${block_type}" id="feedback_block"  class="editor_target_element active_editor_target_element"
                    style="border-radius: 3px; background: #ffffff">
                    <div class="card_block_cover" style="min-width: 290px; background: transparent; width: 100%; padding: 15px;">
                        <div class="card_block_title"
                            style="margin: 0px 0px 11px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Oh sorry, We are not available right now? kindly leave a message.</div>
                        <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                            <div class="social_grid">
                                <div onclick="feedbackVideoRecord()"
                                    style="display: block; text-align: center; height: auto; padding: 5px 0px;"
                                    class="social_media_handle" data_name="video"
                                    title="Send video feedback">
                                    <div>
                                        <svg style="width: 28px; height: auto;" xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                            <path d="M15 10l4.553 -2.276a1 1 0 0 1 1.447 .894v6.764a1 1 0 0 1 -1.447 .894l-4.553 -2.276v-4z" />
                                            <rect x="3" y="6" width="12" height="12" rx="2" />
                                            <line x1="7" y1="12" x2="11" y2="12" />
                                            <line x1="9" y1="10" x2="9" y2="14" />
                                        </svg>
                                    </div>
                                    <div>
                                        <span style="color: #ffffff; padding: 0; font-size: 13px;">Video</span>
                                    </div>
                                </div>
                                <div onclick="feedbackAudioRecord()" style="display: block; text-align: center; height: auto; padding: 5px 0px;"
                                    class="social_media_handle" data_name="audio" title="Send audio feedback">
                                    <div>
                                        <svg style="width: 28px; height: auto;" xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                            <rect x="9" y="2" width="6" height="11" rx="3" />
                                            <path d="M5 10a7 7 0 0 0 14 0" />
                                            <line x1="8" y1="21" x2="16" y2="21" />
                                            <line x1="12" y1="17" x2="12" y2="21" />
                                        </svg>
                                    </div>
                                    <div>
                                        <span style="color: #ffffff; padding: 0; font-size: 13px;">Audio</span>
                                    </div>
                                </div>
                                <div onclick="sendFeedbackText()" style="display: block; text-align: center; height: auto; padding: 5px 0px;"
                                    class="social_media_handle" data_name="text" title="Send text feedback">
                                    <div>
                                        <svg style="width: 28px; height: auto;" xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                            <rect x="2" y="6" width="20" height="12" rx="2" />
                                            <line x1="6" y1="10" x2="6" y2="10" />
                                            <line x1="10" y1="10" x2="10" y2="10" />
                                            <line x1="14" y1="10" x2="14" y2="10" />
                                            <line x1="18" y1="10" x2="18" y2="10" />
                                            <line x1="6" y1="14" x2="6" y2="14.01" />
                                            <line x1="18" y1="14" x2="18" y2="14.01" />
                                            <line x1="10" y1="14" x2="14" y2="14" />
                                        </svg>
                                    </div>
                                    <div>
                                        <span style="color: #ffffff; padding: 0; font-size: 13px;">Text</span>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>`;
        break;
    }

    if (empty(block_to_render) === false) {
      $(".editor_target_element").removeClass("active_editor_target_element");
      $(".editor_target_element_container").append(block_to_render);

      if (block_type == "presenter") {
        if (document.getElementById("presenter_video")) {
          presenter_video_listeners();
          setTimeout(() => {
            let video_tag = $("#presenter_video")[0];
            video_tag.pause();
            $(".presenter_video_player_btn").show();
            document
              .getElementById("presenter_video")
              .addEventListener("ended", function (e) {
                $(".presenter_video_player_btn").show();
              });

            document
              .getElementById("presenter_video")
              .addEventListener("play", function (e) {
                $(".presenter_video_player_btn").hide();
              });
          }, 200);
        }
      }

      if (block_type == "conversation") {
        if (!empty(rtc.channel)) {
          setTimeout(() => {
            $(".converse_btn").removeClass("agora_inactive_btn");
          }, 1000);
        }

        if (!empty(twilio_call_reciever_token)) {
          setTimeout(() => {
            $(".converse_btn").removeClass("twilio_inactive_btn");
          }, 1000);
        }
      }
    }
  });
}

// ENGAGE RATING
$(document)
  .on("mouseover", ".rating_star", function (e) {
    $(".rating_star").find("svg").css("fill", "");
    let rating_index = $(this).index();
    for (let i = 0; i <= rating_index; i++) {
      $(".rating_star:eq(" + i + ")")
        .find("svg")
        .css("fill", "#FFCC36");
    }
  })
  .on("mouseout", function () {
    $(".rating_star").find("svg").css("fill", "");
    if ($(".rating_selected").length > 0) {
      let rating_index = Number($(".rating_grid").attr("value")) - 1;
      for (let i = 0; i <= rating_index; i++) {
        $(".rating_star:eq(" + i + ")")
          .find("svg")
          .css("fill", $(".engage_data_submit").css("background-color"));
      }
    }
  });

$(document).on("click", ".rating_star", function (e) {
  $(".rating_star").removeClass("rating_selected");
  $(".rating_star").find("svg").css("fill", "");
  let rating_index = $(this).index();
  $(this).addClass("rating_selected");
  $(".rating_grid").attr("value", rating_index + 1);
  for (let i = 0; i <= rating_index; i++) {
    $(".rating_star:eq(" + i + ")")
      .find("svg")
      .css("fill", $(".engage_data_submit").css("background-color"));
  }
});

// ENGAGE SURVEY ANSWER PICKER
$(document).on("click touch touchstart", ".answer_single", function () {
  $(".answer_badge").css("background", "");
  $(".survey_answer_grid").attr(
    "value",
    $(this).find(".answer_text").text().toLowerCase()
  );
  $(this)
    .find(".answer_badge")
    .css("background", $(".engage_data_submit").css("background-color"));
});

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

// SET LIST BULLETIN
let i_list_type = document.getElementsByClassName("i_list_type");
i_list_type.forEach((select) => {
  select.addEventListener("change", function (event) {
    // CALL THE SET THE ANSWER TAGS
    if (event.target.value !== "") {
      answer_tags = answer_tags_array[Number(event.target.value)];

      $(".answer_single:visible").each(function (i, element) {
        $(`.answer_badge:eq(${i})`).text(answer_tags[i]);
      });
    }
  });
});
// END OF LIST BULLETIN

// ENGAGE INPUT FIELD VISIBILITY
let engage_data_visibility = (state, data_name) => {
  if (state) {
    $(".active_editor_target_element [data_name='" + data_name + "']").show();
  } else {
    $(".active_editor_target_element [data_name='" + data_name + "']").hide();
  }
  setTimeout(() => {
    autoSaveChanges();
    re_renderMoveable();
  }, 10);
};

if (editing === true) {
  // HOVER ON BLOCK ELEMENT
  $(document).on("mouseenter", ".editor_target_element", function (e) {
    if (
      $(this).attr("active_block_type") != "board" &&
      $(this).attr("active_block_type") != "presenter"
    ) {
      if (!$(this).hasClass("active_editor_target_element")) {
        $(this).addClass("block_hovered");
      } else {
        $(this).removeClass("block_hovered");
      }
    }
  });
  $(document).on("mouseleave click", ".editor_target_element", function (e) {
    $(this).removeClass("block_hovered");
  });
}
if (editing !== true) {
  // SETUP INTERACTION DATA
  $(document).on("click touch touchstart", ".engage_data_submit", function () {
    let interaction_object = {
      type: $(this).closest(".editor_target_element").attr("active_block_type"),
      title: $(this)
        .closest(".editor_target_element")
        .find(".card_block_title")
        .text(),
      response: null,
    };
    let audience_object = {
      token: "",
      flow: edit_id,
      name: "",
      email: "",
      phone: "",
      device: isMobile() ? "mobile" : "desktop",
      country: user_country,
      source: "engage",
    };
    let response_array = [];
    let data_holders = $(this)
      .closest(".editor_target_element")
      .find("[data_name]:visible");
    let lastID = data_holders.length - 1;
    data_holders.each((i, data) => {
      let response_object = {
        name: $(data).attr("data_name"),
        value:
          $(data).get(0).localName.toLowerCase() == "div"
            ? $(data).attr("value")
            : $(data).val(),
      };

      if (!empty(response_object.value)) {
        response_array.push(response_object);
        if (["name", "email", "phone"].includes(response_object.name)) {
          if (response_object.name == "email") {
            if (validateEmail(response_object.value) === false) {
              widget_notification("Email is not a valid address");
              return false;
            } else {
              audience_object["email"] = response_object.value;
            }
          }
          if (response_object.name == "phone") {
            if (validatePhone(response_object.value) === false) {
              widget_notification("Phone is not valid; i.e: +1234567890");
              return false;
            } else {
              audience_object["phone"] = response_object.value;
            }
          }
          if (response_object.name == "name") {
            audience_object["name"] = response_object.value;
          }
        }
      } else {
        widget_notification(
          ucwords(response_object.name) + " can't be left empty"
        );
        return false;
      }

      if (i == lastID) {
        if (data_holders.length <= response_array.length) {
          // SAVING INTERACTION
          interaction_object.response = response_array;
          var interaction_data = {
            data: {
              token: "",
              flow: edit_id,
              interaction: JSON.stringify(interaction_object),
              device: isMobile() ? "mobile" : "desktop",
              country: user_country,
            },
          };
          callAPIPost(
            "/remote/save_flow_interaction",
            interaction_data,
            function (report) {
              if (report.status == 200) {
                if (document.getElementById("presenter_video")) {
                  let video_tag = $("#presenter_video")[0];
                  video_tag.pause();
                  $(".presenter_video_player_btn").show();
                }
                $("#thank_you_page").show();
              }
            }
          );

          // SAVING AUDIENCE
          if (!empty(audience_object.email) || !empty(audience_object.phone)) {
            let audience_data = {
              data: audience_object,
            };
            callAPIPost(
              "/remote/save_flow_audience",
              audience_data,
              function (report) {}
            );
          }
        } else {
          console.log("missing a data field");
        }
      }
    });
  });
}

// SETUP SEQUENCE DATA
let get_sequences = () => {
  let sequence_array = [];
  let sequence_holders = $("[sequence]");
  sequence_holders.each((i, sequence) => {
    let sequence_object = {
      sequence_trigger: $(sequence)
        .clone()
        .removeAttr("sequence")
        .removeAttr("sequence_type")
        .removeAttr("onclick")
        .wrap("<div/>")
        .parent()
        .html()
        .replace(" active_editor_target_element", "")
        .replace(/\t/g, "")
        .replace(/<!--[\s\S]*?-->/g, ""),
      sequence_value: $(sequence).attr("sequence"),
      sequence_type: $(sequence).attr("sequence_type"),
    };
    sequence_array.push(sequence_object);
  });
  return sequence_array;
};

// SHOW MORE SYSTEM ASSETS BUTTON
if (editing === true) {
  $(".system_show_more_btn").on("click touch touchstart", function () {
    let assets_visible = $(
      ".system_asset_result_holder .figure_searched_assets:visible"
    ).length;
    array_to_loop = asset_array.data.slice(
      assets_visible,
      Number(assets_visible) + 12
    );
    array_to_loop.forEach((item) => {
      let result_div = `<div onclick="use_this_asset('image', '../my_assets/${
        asset_array.type
      }/${item}')" style="padding: 5px; display: none" class="${
        asset_array.type == "icons" || asset_array.type == "icon"
          ? "figure_searched_assets figure_searched_assets_2"
          : "figure_searched_assets"
      }">
                <img style="padding: 5px;" src="../my_assets/${
                  asset_array.type
                }/${item}">
            </div>`;
      $(".system_asset_result_holder").append(result_div);
    });
    if (
      $(".system_asset_result_holder .figure_searched_assets:visible").length ==
      asset_array.data.length
    ) {
      $(".system_asset_result_holder .figure_searched_assets").hide();
      $(".system_asset_result_holder .figure_searched_assets:lt(6)").show();
    } else {
      $(
        ".system_asset_result_holder .figure_searched_assets:hidden:lt(6)"
      ).show();
    }
    if (
      $(".system_asset_result_holder .figure_searched_assets:visible").length ==
      asset_array.data.length
    ) {
      $(this).html(`
                <svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                    <polyline points="6 15 12 9 18 15" />
                </svg>
                <span translator="Show less">Show less</span>
            `);
    } else {
      $(this).html(`
                <svg style="width: 24px; margin-top: 2px; margin-right: 5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                    <polyline points="6 9 12 15 18 9" />
                </svg>
                <span translator="Show more">Show more</span>
            `);
    }
  });
}

// KEYBOARD SHORTCUTS
if (editing === true) {
  $("html").keyup(function (e) {
    // DELETE
    if (e.keyCode == 46) {
      element_customizer("javascript", "delete", null);
    }
    // DUPLICATE
    if ((e.ctrlKey || e.metaKey) && e.keyCode == 86) {
      if ($("input:focus").length < 1) {
        element_customizer("javascript", "duplicate", null);
      }
    }
    // OPEN EXPORT MODAL
    shortcut.add("Ctrl+S", function () {
      $(".export_modal").show();
    });
  });
}

// FILTER SYSTEM ASSETS
if (editing === true) {
  $(".system_form_btn").on("click touch touchstart", function () {
    $(".figure_searched_assets").hide();
    render_system_assets(
      $(".active_editor_target_element").attr("active_block_type"),
      $(".system_form_input").val()
    );
  });

  $(".system_form_input").on("keyup", function () {
    let keyword = $(".system_form_input").val();
    if (empty(keyword)) {
      render_system_assets(
        $(".active_editor_target_element").attr("active_block_type")
      );
    }
  });

  // MAKE TEXT BLOCK EDITABLE
  $(document).on("dblclick", ".active_editor_target_element", function (e) {
    e.stopPropagation();
    if (
      ["text", "slogan", "button"].includes($(this).attr("active_block_type"))
    ) {
      $(this).css("cursor", "text").attr("contentEditable", true).focus();
      $(this).on("blur", function () {
        $(this).css("cursor", "move").removeAttr("contentEditable");
      });
      $(this).on("keyup", function () {
        re_renderMoveable();
      });
    }
  });
}

// RENDER SYSTEM ASSETS
let render_system_assets = (type, filter = null) => {
  switch (type) {
    case "shapes":
    case "shape":
      asset_array = { type: "shapes", data: shapes_array };
      $(".system_asset_result_holder").css("column-count", 3);
      break;
    case "emojis":
    case "emoji":
      asset_array = { type: "emojis", data: emojis_array };
      $(".system_asset_result_holder").css("column-count", 3);
      break;
    case "blobs":
    case "blob":
      asset_array = { type: "blobs", data: blobs_array };
      $(".system_asset_result_holder").css("column-count", 3);
      break;
    case "icons":
    case "icon":
      asset_array = { type: "icons", data: icons_array };
      $(".system_asset_result_holder").css("column-count", 3);
      break;
    case "stickers":
    case "sticker":
      asset_array = { type: "stickers", data: stickers_array };
      $(".system_asset_result_holder").css("column-count", 2);
      break;
    case "gestures":
    case "gesture":
      asset_array = { type: "gestures", data: gestures_array };
      $(".system_asset_result_holder").css("column-count", 2);
      break;
    case "texts":
    case "text":
    case "textuals":
    case "textual":
      asset_array = { type: "textuals", data: textuals_array };
      $(".system_asset_result_holder").css("column-count", 2);
      break;
    case "frames":
    case "frame":
      asset_array = { type: "frames", data: frames_array };
      $(".system_asset_result_holder").css("column-count", 1);
      break;
    case "illustrations":
    case "illustration":
      asset_array = { type: "illustrations", data: illustrations_array };
      $(".system_asset_result_holder").css("column-count", 3);
      break;
    case "logos":
    case "logo":
      asset_array = { type: "logos", data: logos_array };
      $(".system_asset_result_holder").css("column-count", 3);
      break;
    case "patterns":
    case "pattern":
      asset_array = { type: "patterns", data: patterns_array };
      $(".system_asset_result_holder").css("column-count", 2);
      break;
    case "products":
    case "product":
      asset_array = { type: "products", data: products_array };
      $(".system_asset_result_holder").css("column-count", 2);
      break;
    case "peoples":
    case "people":
      asset_array = { type: "people", data: people_array };
      $(".system_asset_result_holder").css("column-count", 2);
      break;
    case "scribbles":
    case "scribble":
      asset_array = { type: "scribbles", data: scribbles_array };
      $(".system_asset_result_holder").css("column-count", 3);
      break;
    case "animojis":
    case "animoji":
      asset_array = { type: "animojis", data: animojis_array };
      $(".system_asset_result_holder").css("column-count", 3);
      break;
  }
  if (empty(asset_array) == false) {
    $(".system_div").show();
    $(".system_asset_result_holder").html("");
    if (filter != null) {
      asset_array.data = asset_array.data.filter(function (e) {
        return e.includes(filter);
      });
      array_to_loop = asset_array.data.slice(0);
    } else {
      array_to_loop = asset_array.data.slice(0, 6);
    }
    array_to_loop.forEach((item) => {
      let result_div = `<div onclick="use_this_asset('${
        asset_array.type == "textuals" ? "textual" : "image"
      }', '../my_assets/${
        asset_array.type
      }/${item}')" style="padding: 5px; display: none" class="${
        asset_array.type == "icons" || asset_array.type == "textuals"
          ? "figure_searched_assets figure_searched_assets_2"
          : "figure_searched_assets"
      }">
                <img style="padding: 5px;" src="../my_assets/${
                  asset_array.type
                }/${item}">
            </div>`;
      $(".system_asset_result_holder").append(result_div);
    });
    if (filter != null) {
      $(
        ".system_asset_result_holder .figure_searched_assets:lt(" +
          asset_array.data.length +
          ")"
      ).show();
      $(".system_show_more_btn").hide();
    } else {
      $(".system_asset_result_holder .figure_searched_assets:lt(6)").show();
      $(".system_show_more_btn").show();
    }
  }
};

// RENDER ANIMATIONS
const addAnimation = (selector, index, animation) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      $(".moveable-control-box").hide();
    }, 10);
    let node = document.querySelectorAll(selector)[index];
    $(node).wrap('<div class="editor_element_wrapper"></div>');
    const animationName = `animate__${animation}`;
    $(node).parent().addClass(`animate__animated`);
    $(node).parent().addClass(animationName);
    function handleAnimationEnd(event) {
      event.stopPropagation();
      $(node).parent().removeClass(`animate__animated`);
      $(node).parent().removeClass(animationName);
      node.setAttribute("animation", animation);
      $(node).unwrap();
      re_renderMoveable();
      resolve("Animation end");
    }
    $(node).parent().on("animationend", handleAnimationEnd);
  });

// MODULE SIDEBAR TABS
if (editing === true) {
  $(".moduleItemElement").on("click touch touchstart", function () {
    $(".moduleItemElement").removeClass("ant-menu-item-selected");
    $(".editor_module_items").hide();
    $(this).addClass("ant-menu-item-selected");
    $(`.${$(this).attr("module_type")}`).show();
    if ($(".blocks_menu aside").css("display") == "none") {
      $(".blocks_menu_controller").trigger("click");
    }
  });
}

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
      $(".active_editor_target_element .card_block_avatar img").attr(
        "src",
        meta.image.url
      );
      $(".active_editor_target_element .card_block_name").text(
        ucwords(meta.title)
      );
      $(".active_editor_target_element .card_block_username").text(
        ucwords(meta.author)
      );
      $(".active_editor_target_element .card_block_audio audio").attr(
        "src",
        meta.audio.url
      );
      break;
    case "blog":
      $(".active_editor_target_element .card_block_title").text(
        ucwords(meta.title)
      );
      $(".active_editor_target_element .card_block_source img").attr(
        "src",
        meta.logo.url
      );
      $(".active_editor_target_element .card_block_date").text(
        date_format(new Date(meta.date), "%d-%m-%Y %H:%M:%S", true)
      );
      break;
    case "website":
      $(".active_editor_target_element .card_block_title").text(
        ucwords(meta.title)
      );
      $(".active_editor_target_element .card_block_name").text(
        ucfirst(meta.hostname.split(".")[0])
      );
      $(".active_editor_target_element .card_block_username").text(meta.url);
      $(".active_editor_target_element .card_block_avatar img").attr(
        "src",
        meta.logo.url
      );
      break;
    case "amazon":
    case "shopify":
      $(".active_editor_target_element .card_block_name").text(
        ucwords(meta.title)
      );
      $(".active_editor_target_element .card_block_username").text(
        "$" + meta.price.replace(/[^\d.-]/g, "")
      );
      $(".active_editor_target_element .card_block_ticker").text(
        ucfirst("In-stock")
      );
      $(".active_editor_target_element .card_block_video img").attr(
        "src",
        meta.image.url
      );
      break;
    case "twitter":
      // $(".active_editor_target_element .card_block_date").text(
      //   date_format(new Date(meta.date), "%d-%m-%Y %H:%M:%S", true)
      // );
      $(".active_editor_target_element .card_block_date").hide();
      $(".active_editor_target_element .card_block_title").html(
        meta.description
      );
      // $(".active_editor_target_element .card_block_username").text(
      //   meta.username
      // );
      $(".active_editor_target_element .card_block_username").hide();
      // $(".active_editor_target_element .card_block_avatar img").attr(
      //   "src",
      //   meta.avatar
      // );
      $(".active_editor_target_element .card_block_avatar img").hide();
      // $(".active_editor_target_element .card_block_name").text(
      //   ucwords(meta.name)
      // );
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
      $(".active_editor_target_element .card_block_username").text(
        ucwords(meta.author)
      );
      let v_image = "";
      if (typeof meta.image === "object" && meta.image !== null) {
        v_image = meta.image.url;
      } else {
        v_iamge = meta.image;
      }
      $(".active_editor_target_element .card_block_cover video").attr(
        "poster",
        v_image
      );

      $(".active_editor_target_element .card_block_name").text(
        ucwords(meta.title.toLowerCase())
      );
      // width="200" height="113"
      let new_meta = meta.iframe.replace(`width="200"`, `min-width="100%"`);
      new_meta = new_meta.replace(`height="113"`, `min-height="100%"`);
      $(".active_editor_target_element .card_block_cover video").replaceWith(
        new_meta
      );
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
    element_customizer("javascript", "href", url);
    re_renderMoveable();
  }, 100);
};

let get_card_meta = (type, url) => {
  url = "https://" + url.replace(/^.*:\/\//i, "");
  if (validURL(url)) {
    $(".createMyCardBtn").addClass("is-loading").text("");
    if (empty(url)) {
      $(".createMyCardBtn")
        .removeClass("is-loading")
        .text($(".createMyCardBtn").attr("alt"));
      statusAlert(
        `Oh so sorry! your ${type.toUpperCase()} link can't be left blank.`,
        "error"
      );
    } else {
      if (
        url.toLowerCase().includes(type.toLowerCase()) ||
        type == "blog" ||
        type == "website" ||
        type == "shopify"
      ) {
        let meta_url = `/remote/get_meta?token=${token}&url=${url}`;
        $.get(meta_url, function (data) {
          $(".createMyCardBtn")
            .removeClass("is-loading")
            .text($(".createMyCardBtn").attr("alt"));

          render_card_meta(type, url, data.data);
        }).fail(function (e) {
          $(".createMyCardBtn")
            .removeClass("is-loading")
            .text($(".createMyCardBtn").attr("alt"));
          statusAlert(
            "Error fetching searched content. Please try again.",
            "error"
          );
        });
      } else {
        $(".createMyCardBtn")
          .removeClass("is-loading")
          .text($(".createMyCardBtn").attr("alt"));
        statusAlert(
          `Your specified url doesn't seem to be a valid ${type.toUpperCase()} link.`,
          "error"
        );
      }
    }
  } else {
    statusAlert(
      "Uh uh! card url you entered is invalid, check and correct it.",
      "error"
    );
  }
};

if (editing === true) {
  $(".render_card_url").on("blur", function () {
    element_customizer("javascript", "href", "");
  });
}

function b64toBlob(b64Data, contentType, sliceSize) {
  contentType = contentType || "";
  sliceSize = sliceSize || 512;

  var byteCharacters = atob(b64Data);
  var byteArrays = [];

  for (var offset = 0; offset < byteCharacters.length; offset += sliceSize) {
    var slice = byteCharacters.slice(offset, offset + sliceSize);

    var byteNumbers = new Array(slice.length);
    for (var i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }

    var byteArray = new Uint8Array(byteNumbers);

    byteArrays.push(byteArray);
  }

  var blob = new Blob(byteArrays, { type: contentType });
  return blob;
}

// TODO, some assets not exporting
let download_design_image = (element_id) => {
  html2canvas(document.getElementById(element_id)).then((canvas) => {
    var base64image = canvas.toDataURL("image/jpeg");
    var block = base64image.split(";");
    var mimeType = block[0].split(":")[1];
    var realData = block[1].split(",")[1];
    var blob = b64toBlob(realData, mimeType);

    const fileStream = streamSaver.createWriteStream(
      `flow_${uniqueId(4, "number")}.jpeg`,
      {
        size: blob.size,
      }
    );
    const readableStream = blob.stream();
    if (window.WritableStream && readableStream.pipeTo) {
      return readableStream.pipeTo(fileStream).then(() => {});
    }
    window.writer = fileStream.getWriter();

    const reader = readableStream.getReader();
    const pump = () =>
      reader
        .read()
        .then((res) =>
          res.done ? writer.close() : writer.write(res.value).then(pump)
        );
    pump();

    window.onunload = () => {
      writableStream.abort();
      writer.abort();
    };

    window.onbeforeunload = (evt) => {
      if (!done) {
        evt.returnValue = `There's an active download, are you sure you want to leave?`;
      }
    };
  });
};

let download_design_gif = (element_id) => {};

let export_design = (type) => {
  let template_value = searchParams.get("type");
  var is_template = empty(template_value) ? false : true;
  var edit_id =
    is_template === true
      ? 0
      : Number(window.location.href.split("/").pop().split("?")[0]);

  rule_check_against = Number(edit_id) > 0 ? 1000000 : rule_check_against;

  plan_rules_checker(
    "flow",
    rule_check_with,
    rule_check_against,
    function (report) {
      if (report == true) {
        $(type + "_btn")
          .addClass("is-loading")
          .text("")
          .css("pointer-events", "none");

        var data_to_send = {
          token: token,
          edit_id: edit_id,
          html: $("#exportable_region")
            .html()
            .replace(/\t/g, "")
            .replace(/<!--[\s\S]*?-->/g, ""),
          sequence:
            get_sequences().length > 0 ? JSON.stringify(get_sequences()) : "",
          width: Number($("#editor-wrapper").css("width").replace("px", "")),
          height: Number($("#editor-wrapper").css("height").replace("px", "")),
        };

        callAPIPost("/remote/save_flow_html", data_to_send, function (report) {
          if (report.status == 200) {
            window.history.pushState("", "", `/editor/${report.data}`);
            removeSavedChanges();
            window.location = `/overview?success=${btoa(report.message)}`;
          }
          $(".export_modal").hide();
          $(type + "_btn")
            .removeClass("is-loading")
            .text($(type + "_btn").attr("alt"))
            .css("pointer-events", "all");
          if (type == "save_only") {
            $(type + "_btn")
              .prepend(`<svg style="width: 22px; margin-bottom: 0px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="var(--white_color)" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                        <rect x="5" y="3" width="14" height="18" rx="2"></rect>
                        <line x1="9" y1="7" x2="15" y2="7"></line>
                        <line x1="9" y1="11" x2="15" y2="11"></line>
                        <line x1="9" y1="15" x2="13" y2="15"></line>
                    </svg>`);
          }
        });
        switch (type) {
          case "image":
            download_design_image("exportable_region");
            break;
          case "gif":
            download_design_gif("exportable_region");
            break;
        }
      }
    }
  );
};

let export_temp_design = (type) => {
  // DISABLED THE FLOWS, THUMBNAILS AND TEMPLATE BUTTON,

  let displayThumbnail = _x("display-thumbnail");
  displayThumbnail.style.display = "flex";
  displayThumbnail.style.justifyContent = "center";
  displayThumbnail.style.alignItems = "center";
  displayThumbnail.innerHTML = `<strong> Generating Thumbnail ... </strong>`;

  let thumbnailBtn = _x("btn-thumbnail-generate");
  let templateBtn = _x("exportTemplateBtn");
  let flowBtn = _x("save_only_btn");

  thumbnailBtn.disabled = true;
  templateBtn.disabled = true;
  flowBtn.disabled = true;
  let template_value = searchParams.get("type");
  var is_template = empty(template_value) ? false : true;
  var edit_id =
    is_template === true
      ? 0
      : Number(window.location.href.split("/").pop().split("?")[0]);

  rule_check_against = Number(edit_id) > 0 ? 1000000 : rule_check_against;

  plan_rules_checker(
    "flow",
    rule_check_with,
    rule_check_against,
    function (report) {
      if (report == true) {
        $(type + "_btn")
          .addClass("is-loading")
          .text("")
          .css("pointer-events", "none");

        var data_to_send = {
          token: token,
          edit_id: edit_id,
          html: $("#exportable_region")
            .html()
            .replace(/\t/g, "")
            .replace(/<!--[\s\S]*?-->/g, ""),
          sequence:
            get_sequences().length > 0 ? JSON.stringify(get_sequences()) : "",
          width: Number($("#editor-wrapper").css("width").replace("px", "")),
          height: Number($("#editor-wrapper").css("height").replace("px", "")),
        };

        callAPIPost("/remote/save_temp_html", data_to_send, function (report) {
          if (report.status == 200) {
            // window.location = `/overview?success=${btoa(report.message)}`;
            alert("Thumb nail saved successfully");

            // ENABLE ALL THE BUTTON
            thumbnailBtn.disabled = false;
            templateBtn.disabled = false;
            flowBtn.disabled = false;
            displayThumbnail.innerHTML = "";
            displayThumbnail.innerText = "";
            // END OF ENABLED BUTTONS

            const img = document.createElement("img");
            img.src = report.data.screenshot_url;
            templateBtn.setAttribute(
              "data-thumbnail-path",
              report.data.screenshot_url
            );
            displayThumbnail.appendChild(img);
          } else {
            displayThumbnail.innerHTML = "Failed.. try again ";
            thumbnailBtn.disabled = false;
            templateBtn.disabled = true;
            flowBtn.disabled = false;

            alert("Failed to generate Thumbnail");
          }
        });
      }
    }
  );
};

let export_template = (type) => {
  var edit_id = Number(window.location.href.split("/").pop().split("?")[0]);
  let thumbnail_path = _x("exportTemplateBtn").getAttribute(
    "data-thumbnail-path"
  );
  $(type + "_btn")
    .addClass("is-loading")
    .text("")
    .css("pointer-events", "none");

  var data_to_send = {
    token: token,
    edit_id: edit_id,
    html: $("#exportable_region")
      .html()
      .replace(/\t/g, "")
      .replace(/<!--[\s\S]*?-->/g, ""),
    name: $("#template_name").val(),
    category: $("#template_category").val(),
    thumbnail_path: thumbnail_path,
  };

  callAPIPost("/remote/save_template", data_to_send, function (report) {
    if (report.status == 200) {
      window.history.pushState("", "", `/editor/${report.data}`);
      removeSavedChanges();
      window.location = `/templates/all?success=${btoa(report.message)}`;
    }
    closeModal("createNewTemplate");
    $(type + "_btn")
      .removeClass("is-loading")
      .text($(type + "_btn").attr("alt"))
      .css("pointer-events", "all");
    if (type == "save_only") {
      $(type + "_btn")
        .prepend(`<path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <path d="M6 4h10l4 4v10a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2" />
            <circle cx="12" cy="14" r="2" />
            <polyline points="14 4 14 8 8 8 8 4" />`);
    }
  });
};

if (editing !== true) {
  $(document).on("click", ".mailto_email", function () {
    var address = $(".mailto_email")
      .closest(".editor_target_element")
      .find("[data_name=recipient]")
      .val();
    var message = $(".mailto_email")
      .closest(".editor_target_element")
      .find("[data_name=message]")
      .val();
    window.open(`mailto:${address}?body=${message}`, "_blank");
    return false;
  });
}

var getRotationDegrees = (obj) => {
  var matrix =
    obj.css("-webkit-transform") ||
    obj.css("-moz-transform") ||
    obj.css("-ms-transform") ||
    obj.css("-o-transform") ||
    obj.css("transform");
  if (matrix !== "none") {
    var values = matrix.split("(")[1].split(")")[0].split(",");
    var a = values[0];
    var b = values[1];
    var angle = Math.round(Math.atan2(b, a) * (180 / Math.PI));
  } else {
    var angle = 0;
  }
  return angle < 0 ? (angle += 360) : angle;
};

let setHistory = () => {
  if ($(".active_editor_target_element").attr("active_block_type") != "board") {
    setTimeout(() => {
      $("[history_type]:visible").each(function (index, element) {
        var historyType = $(element).attr("history_type");
        var historyData = $(element).attr("history_data");
        switch (historyData) {
          case "title":
            var state = $(
              ".active_editor_target_element .card_block_title"
            ).text();
            $(element).val(state);
            break;
          case "facebook":
          case "twitter":
          case "instagram":
          case "linkedin":
          case "recipient":
          case "click_to_chat":
          case "sms":
          case "phone_call":
          case "live_chat":
          case "audio":
          case "video":
          case "sms_recipient":
          case "phone_call_recipient":
            if (historyType == "check") {
              var state = $(
                ".active_editor_target_element [data_name='" +
                  historyData +
                  "']"
              ).is(":visible");
              if (state == true) {
                $(element).attr("checked", true).prop("checked", true);
                $(element).change();
              } else {
                $(element).removeAttr("checked").prop("checked", false);
                $(element).change();
              }
            }
            if (historyType == "click") {
              var state = empty(
                $(
                  ".active_editor_target_element [data_name='" +
                    historyData +
                    "']"
                ).attr("onclick")
              )
                ? ""
                : $(
                    ".active_editor_target_element [data_name='" +
                      historyData +
                      "']"
                  )
                    .attr("onclick")
                    .match(/'((?:\\.|[^'\\])*)'/)[1];
              $(element).val(state);
            }
            if (historyType == "input") {
              var state = $(
                ".active_editor_target_element [data_name='" +
                  historyData +
                  "']"
              ).val();
              $(element).val(state);
            }
            if (historyType == "select") {
              var state = empty(
                $(
                  ".active_editor_target_element[data_name='click_to_chat']"
                ).attr("onclick")
              )
                ? "none"
                : $(
                    ".active_editor_target_element[data_name='click_to_chat']"
                  ).attr("onclick");
              $(element).val(state);
            }
            break;
          case "answer":
            var state = $(
              ".active_editor_target_element .answer_text:eq(" +
                historyType +
                ")"
            ).text();
            $(element).val(state);
            break;
          case "value":
            var state = $(".active_editor_target_element").text();
            $(element).val(state);
            break;
          case "external_url":
            var state = $(".active_editor_target_element").attr("src");
            $(element).val(state);
            break;
          case "text_align":
            var state = $(".active_editor_target_element").css("text-align");
            $(".text_alignment").removeClass("active_edit_hover");
            $("[history_type='" + state + "']").addClass("active_edit_hover");
            break;
          case "white_space":
            var state = $(".active_editor_target_element").css("white-space");
            $(".text_alignment").removeClass("active_edit_hover");
            $("[history_type='" + state + "']").addClass("active_edit_hover");
            break;
          case "font_weight":
            $("[history_type='bold']").removeClass("active_edit_hover");
            var state = $(".active_editor_target_element").css("font-weight");
            $("[history_type='" + state + "']").addClass("active_edit_hover");
            break;
          case "font_style":
            $("[history_type='italic']").removeClass("active_edit_hover");
            var state = $(".active_editor_target_element").css("font-style");
            $("[history_type='" + state + "']").addClass("active_edit_hover");
            break;
          case "text_decoration":
            $("[history_type='underline']").removeClass("active_edit_hover");
            var state = $(".active_editor_target_element").css(
              "text-decoration"
            );
            $("[history_type='" + state + "']").addClass("active_edit_hover");
            break;
          case "text_decoration":
            $("[history_type='line-through']").removeClass("active_edit_hover");
            var state = $(".active_editor_target_element").css(
              "text-decoration"
            );
            $("[history_type='" + state + "']").addClass("active_edit_hover");
            break;
          case "text_transform":
            $("[history_type='uppercase']").removeClass("active_edit_hover");
            var state = $(".active_editor_target_element").css(
              "text-transform"
            );
            $("[history_type='" + state + "']").addClass("active_edit_hover");
            break;
          case "style":
            if (historyType == "drop-shadow") {
              setTimeout(() => {
                if (
                  $(".active_editor_target_element").css("filter") ==
                    "drop-shadow(rgba(0, 0, 0, 0) 0px 0px 0px)" &&
                  $(".drop_shadow_block:visible").length > 0
                ) {
                  $(element).prop("checked", false);
                  $(".drop_shadow_color_controller").hide();
                } else {
                  $(element).prop("checked", true);
                  $(".drop_shadow_color_controller").show();
                }
              }, 200);
            } else {
              if (historyType == "rotate") {
                var state =
                  $(".active_editor_target_element").css("transform") == "none"
                    ? ""
                    : getRotationDegrees($(".active_editor_target_element"));
                state = empty(state) ? 0 : state;
                $(element).val(Number(state));
              } else {
                var state = $(".active_editor_target_element").css(historyType);
                state = empty(state) ? "none" : state.replace("px", "");
                $(element).val(state);
                if (historyType == "filter") {
                  if (
                    $(".active_editor_target_element")
                      .css("filter")
                      .includes("blur(")
                  ) {
                    $(".blur_level_controller").show();
                  } else {
                    $(".blur_level_controller").hide();
                  }
                }
              }
            }
            break;
          case "presentation_video_link":
            var state = $(
              ".active_editor_target_element .card_block_video video"
            ).attr("src");
            $(element).val(state);
            break;
          case "presentation_video_end":
            var state = empty(
              $(".active_editor_target_element").attr("on_end_action_type")
            )
              ? "none"
              : $(".active_editor_target_element").attr("on_end_action_type");
            $("#onend_type").val(state);
            if (
              !empty(
                $(".active_editor_target_element").attr("on_end_action_type")
              )
            ) {
              $("[history_type='onend_" + state + "']").val(
                $(".active_editor_target_element").attr("on_end_action_value")
              );
            }
            setTimeout(() => {
              $("#onend_type").change();
            }, 200);
            break;
          case "product":
            if (historyType == "photo") {
              var state = $(
                ".active_editor_target_element .card_block_video img"
              ).attr("src");
            }
            if (historyType == "name") {
              var state = $(
                ".active_editor_target_element .card_block_name"
              ).text();
            }
            if (historyType == "price") {
              var state = $(
                ".active_editor_target_element .card_block_username"
              ).text();
            }
            if (historyType == "label") {
              var state = $(
                ".active_editor_target_element .card_block_ticker"
              ).text();
            }
            $(element).val(state);
            break;
          case "hyperlink":
            var state = empty(
              $(".active_editor_target_element").attr("sequence_type")
            )
              ? "none"
              : $(".active_editor_target_element").attr("sequence_type");
            $("#onclick_type").val(state);
            if (
              !empty($(".active_editor_target_element").attr("sequence_type"))
            ) {
              $("[history_type='onclick_" + state + "']").val(
                $(".active_editor_target_element").attr("sequence")
              );
            }
            setTimeout(() => {
              $("#onclick_type").change();
            }, 200);
            break;
          case "animation":
            var state = $(".active_editor_target_element").attr("animation");
            $(element).val(state);
            break;
          case "choose_redirect_flow":
            var state = $(".active_editor_target_element").attr(
              "choose_redirect_flow"
            );
            $(element).val(state);
            break;
          case "video_audio_property":
            if (
              $(".active_editor_target_element").attr("active_block_type") ==
              "presenter"
            ) {
              if (historyType == "fit") {
                var state = empty(
                  $(
                    ".active_editor_target_element .card_block_cover video"
                  ).attr(historyType)
                )
                  ? false
                  : true;
              } else {
                var state = $(
                  ".active_editor_target_element .card_block_cover video"
                ).prop(historyType);
              }
            } else {
              if (historyType == "fit") {
                var state = empty(
                  $(".active_editor_target_element").attr(historyType)
                )
                  ? false
                  : true;
              } else {
                var state = $(".active_editor_target_element").prop(
                  historyType
                );
              }
            }
            if (state == true) {
              $(element).attr("checked", true).prop("checked", true);
              $(element).change();
            } else {
              $(element).removeAttr("checked").prop("checked", false);
              $(element).change();
            }
            break;
          case "color":
            setTimeout(() => {
              if (history_type == "tint-color") {
                var state = $(".active_editor_target_element").attr(
                  history_type
                );
                $(element).find("[nameref='RGBHEX']").val(state);
              } else {
                var state = $(".active_editor_target_element").css(
                  history_type
                );
                $(element).find("[nameref='RGBHEX']").val(rgbToHex(state));
              }
            }, 200);
            break;
        }
      });
    }, 200);
  } else {
    $("[history_type='drop-shadow']").prop("checked", false);
    $(".drop_shadow_color_controller").hide();
  }
};

let videoFitting = (status) => {
  if (
    $(".active_editor_target_element").attr("active_block_type") == "presenter"
  ) {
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
  } else {
    var editor_height = Number(
      $("#editor-wrapper").css("height").replace("px", "")
    );
    var editor_width = Number(
      $("#editor-wrapper").css("width").replace("px", "")
    );
    if (status == true) {
      $("video.active_editor_target_element").attr("fittedVideo", true);
      $("video.active_editor_target_element").attr("fit", true);
      $("video.active_editor_target_element").css(
        "height",
        `${editor_height}px`
      );
      $("video.active_editor_target_element").css("width", `${editor_width}px`);
      $("video.active_editor_target_element").css("object-fit", "cover");
    } else {
      $("video.active_editor_target_element").removeAttr("fittedVideo");
      $("video.active_editor_target_element").removeAttr("fit");
      $("video.active_editor_target_element").css("height", "auto");
      $("video.active_editor_target_element").css("width", "250px");
      $("video.active_editor_target_element").css("object-fit", "contain");
    }
  }
  re_renderMoveable();
};

let autoSaveChanges = () => {
  var storage_name = "cubeet_" + token;
  setTimeout(() => {
    let previousHtml = $("#exportable_region").html();
    let changes = previousHtml
      .replace(/block_hovered/g, "")
      .replace(/active_editor_target_element/g, "");
    setStorage(storage_name.toString(), JSON.stringify(changes), 3000000000);
  }, 500);
};

let getSavedChanges = () => {
  var storage_name = "cubeet_" + token;
  var last_saved_changes = JSON.parse(getStorage(storage_name));
  if (!empty(last_saved_changes)) {
    $("#exportable_region").html("");
    setTimeout(() => {
      $("#exportable_region").html(last_saved_changes);
      setTimeout(() => {
        $('.editor_target_element:hidden:not("#outside_editor_target")').show();
        moveable.destroy();
        initMoveable();
      }, 200);
    }, 200);
  }
};

let removeSavedChanges = () => {
  var storage_name = "cubeet_" + token;
  removeStorage(storage_name);
};

let leaveEditorWindow = () => {
  statusConfirm("Are you sure you have saved your work?", function (response) {
    if (response) {
      removeSavedChanges();
      window.location = "/overview";
    }
  });
};

// VIDEO RECORDING
let recorder;
let video;

$("#video_recording_btn").on("click", function () {
  video = document.getElementById("presenter_video");
  var editor_height = Number(
    $("#editor-wrapper").css("height").replace("px", "")
  );
  var editor_width = Number(
    $("#editor-wrapper").css("width").replace("px", "")
  );

  if ($("#video_recording_btn").hasClass("recording_active") === false) {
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

// CHAT
let scrollBottom = (selector) => {
  if ($(selector).length > 0) {
    var element = document.querySelector(selector);
    element.scrollTop = element.scrollHeight;
  }
};

// LIVE PHONE CALL
let twilioDevice;
let twilio_call_reciever_token;
let initTwilioClient = () => {
  twilioDevice = new Twilio.Device();

  var data_to_send = {
    flow: edit_id,
  };

  // GET TWILIO CAPABILITY TOKEN
  callAPIPost("/remote/twilio_token", data_to_send, function (report) {
    if (report.status == 200) {
      if (!empty(report.data)) {
        setTimeout(() => {
          $(".converse_btn[data_name='phone_call']").removeClass(
            "twilio_inactive_btn"
          );
          $(".converse_btn[data_name='sms']").removeClass(
            "twilio_inactive_btn"
          );
        }, 1000);

        twilio_call_reciever_token = report.data.user_id;
        let capability_token = report.data.token;
        let fingerprint = report.data.fingerprint;

        // SETUP DEVICE CONTRAINTS
        setupTwilioDevice(capability_token, fingerprint);

        // DEVICE HAS ERROR
        twilioDevice.error(function (error) {
          // MICROPHONE PERMISSION DENIED
          if (error.code == 31201) {
            requestAudioPermission();
          }
          // CLIENT DISCONNECTED
          if (error.code == 31000 || error.code == 31204) {
            setupTwilioDevice(capability_token, fingerprint);
          }
        });

        // DEVICE GOES OFFLINE
        twilioDevice.offline(function () {
          setupTwilioDevice(capability_token, fingerprint);
        });
      } else {
        $(".converse_btn[data_name='phone_call']")
          .addClass("twilio_inactive_btn")
          .css("background", "gray");
        $(".converse_btn[data_name='sms']")
          .addClass("twilio_inactive_btn")
          .css("background", "gray");
      }
    }
  });
};

let hangupLivePhoneCall = () => {
  if (!empty(twilioDevice)) {
    twilioDevice.disconnectAll();
  }
  outgoingAudioElement.pause();
  outgoingAudioElement.currentTime = 0;
  stopTimer();
  openDefaultView();
  $(".connecting_call_text").text("Connect phone call receiver.");
};

let livePhoneCallIsAnswered = () => {
  outgoingAudioElement.pause();
  outgoingAudioElement.currentTime = 0;
  widget_notification("Receiver accepted phone call");
  $(".connecting_call_text").text("Receiver accepted phone call.");
  startTimer();
};

let setupTwilioDevice = (capability_token, fingerprint) => {
  if (!empty(capability_token)) {
    twilioDevice.setup(capability_token, {
      debug: true,
      allowIncomingWhileBusy: false,
      appName: fingerprint,
      closeProtection: "You have an active call, reloading will end call.",
      enableIceRestart: true,
      enableRingingState: true,
      sounds: {
        incoming: SERVER + "/my_assets/media/silence_ringtone.mp3",
        outgoing: SERVER + "/my_assets/media/silence_ringtone.mp3",
      },
    });

    twilioDevice.ready(function (connection) {
      twilioDevice.audio.setAudioConstraints({
        echoCancellation: true,
        noiseSuppression: true,
      });
      twilioDevice.audio.incoming(false);
      twilioDevice.audio.outgoing(false);
    });
  }
};

let requestAudioPermission = () => {
  navigator.mediaDevices
    .getUserMedia({ audio: true })
    .then(function (stream) {
      widget_notification("Microphone accessed successfully.");
    })
    .catch(function (err) {
      widget_notification("Enable your browser's microphone.");
    });
};

let widget_notification_timeout;
let widget_notification = (message) => {
  clearTimeout(widget_notification_timeout);
  $(".flow_event_alert_text").text(message);
  $(".flow_event_alert_holder").css("display", "flex");
  widget_notification_timeout = setTimeout(() => {
    $(".flow_event_alert_holder").hide();
  }, 3000);
};

// SEND INSTANT SMS
let sendLiveSMS = () => {
  let sms_body = $("#sms_body").text().trim();

  let current_website = new URL(
    window.location != window.parent.location
      ? document.referrer
      : document.location.href
  ).hostname;
  let storage_name =
    "cubeet_conversation_caller_" + extractDomain(current_website);
  let last_converation_caller_info = JSON.parse(getStorage(storage_name));

  if (!empty(last_converation_caller_info)) {
    if (!empty(last_converation_caller_info.phone)) {
      rtc.caller_info = last_converation_caller_info;

      let website = current_website
        .replace(/^(?:https?:\/\/)?(?:www\.)?/i, "")
        .split("/")[0];
      let receiver = $("[data_name='sms']")
        .closest(".editor_target_element")
        .find("[data_name=sms_recipient]")
        .val();
      let caller = rtc.caller_info.phone;

      if (typeof Offline != "undefined") {
        if (Offline.state == "up") {
          if (!empty(receiver)) {
            // INIT SMS SENDING
            if (!empty(sms_body)) {
              let data_to_send = {
                data: {
                  token: "",
                  flow: edit_id,
                  body: `${sms_body}... Sent from: ${website} By: ${caller}`,
                  to: receiver,
                },
              };
              $(".message_send_btn").text("Please wait...");
              callAPIPost("/remote/send_sms", data_to_send, function (report) {
                if (report.status == 200) {
                  openDefaultView();
                  hangupLivePhoneCall();
                  widget_notification("SMS has been sent successfully.");
                } else {
                  openDefaultView();
                  hangupLivePhoneCall();
                  widget_notification("Error encountered, SMS sending failed.");
                }
                $(".message_send_btn").text("Send message");
              });
            } else {
              widget_notification("SMS message can't be left blank");
            }
          } else {
            widget_notification("Call receiver was not found.");
            openDefaultView();
          }
        } else {
          widget_notification("Internet connection is required.");
          openDefaultView();
        }
      } else {
        widget_notification("Internet connection is required.");
        openDefaultView();
      }
    } else {
      $("#conversation_caller_email").hide();
      $("#conversation_caller_phone").show();
      $("#video_call_page").css("display", "block");
      $(".video_call_holder").hide();
      $(".caller_details").show();
      $(".sms_view").hide();
    }
  } else {
    $("#conversation_caller_email").hide();
    $("#conversation_caller_phone").show();
    $("#video_call_page").css("display", "block");
    $(".video_call_holder").hide();
    $(".caller_details").show();
    $(".sms_view").hide();
  }
};

let sendLivePhoneCall = (website, receiver, caller) => {
  let video_tag = $("#presenter_video")[0];
  if (!empty(video_tag)) {
    video_tag.pause();
  }

  let params = {
    website: website,
    token: twilio_call_reciever_token,
    receiver: receiver,
    caller: caller,
  };
  let twilio_connection = twilioDevice.connect(params);

  twilio_connection.on("disconnect", function () {
    widget_notification("Call has been disconnected");
    hangupLivePhoneCall();
  });

  twilio_connection.on("cancel", function () {
    widget_notification("Call has been disconnected");
    hangupLivePhoneCall();
  });

  twilio_connection.on("error", function () {
    widget_notification("An error was encountered");
    hangupLivePhoneCall();
  });

  twilio_connection.on("reject", function () {
    widget_notification("Call was rejected by receiver");
    hangupLivePhoneCall();
  });

  twilio_connection.on("warning", function (response) {
    if (
      response === "low-mos" ||
      response === "high-jitter" ||
      response === "high-packet-loss"
    ) {
      widget_notification("Low call quality, poor network");
    }
  });

  twilio_connection.on("warning-cleared", function (response) {
    if (response === "low-mos") {
      widget_notification("Call quality has been restored.");
    }
  });

  twilio_connection.on("accept", function () {
    livePhoneCallIsAnswered();
  });

  twilio_connection.on("ringing", function () {
    outgoingAudioElement.play();
    $(".connecting_call_text").text("Receiver phone currently ringing.");
  });
};

let openDefaultView = () => {
  $("#converse_block").show();
  $("#video_call_page").hide();
  $(".connecting_call_text").show();
  $(".audio_waveform").hide();
  $(".video_call_holder").hide();
  $(".caller_details").show();
};

// SHOW SMS

let openLiveSMS = () => {
  rtc.converse = "sms";
  $("#video_call_page").css("display", "block");
  $(".audio_only_call").hide();
  $(".messages_list_holder").hide();
  $("[video_call_div]").hide();
  $(".video_call_actions").hide();
  $(".message_text_box").css("display", "flex");
  $(".caller_details").hide();
  $(".phone_call_view").hide();
  $(".sms_view").show();
};

// SHOW PHONE CALL
let openLivePhoneCall = () => {
  try {
    console.log("you are initing live call ");
    let current_website = new URL(
      window.location != window.parent.location
        ? document.referrer
        : document.location.href
    ).hostname;
    let storage_name =
      "cubeet_conversation_caller_" + extractDomain(current_website);
    let last_converation_caller_info = JSON.parse(getStorage(storage_name));

    rtc.converse = "phone_call";
    $("#video_call_page").css("display", "block");
    $(".audio_only_call").hide();
    $(".messages_list_holder").hide();
    $("[video_call_div]").hide();
    $(".video_call_actions").hide();
    $(".message_text_box").css("display", "flex");
    $(".caller_details").hide();
    $(".sms_view").hide();

    if (!empty(last_converation_caller_info)) {
      if (!empty(last_converation_caller_info.phone)) {
        rtc.caller_info = last_converation_caller_info;

        call_website = current_website
          .replace(/^(?:https?:\/\/)?(?:www\.)?/i, "")
          .split("/")[0];
        let receiver_phone_number = $("[data_name='phone_call']")
          .closest(".editor_target_element")
          .find("[data_name=phone_call_recipient]")
          .val();
        let caller_phone_number = rtc.caller_info.phone;
        if (typeof Offline != "undefined") {
          if (Offline.state == "up") {
            if (!empty(receiver_phone_number)) {
              // INIT CALL SENDING
              $(".avatar_only_holder").css({
                right: "20px",
                display: "flex",
                "justify-content": "center",
              });
              $(".video_timer").css({ "justify-content": "center" });
              $(".remote_caller_name").text(rtc.caller_info.website);
              $(".sms_view").hide();
              $(".phone_call_view").show();
              sendLivePhoneCall(
                call_website,
                receiver_phone_number,
                caller_phone_number
              );
            } else {
              widget_notification("Call receiver was not found.");
              hangupLivePhoneCall();
            }
          } else {
            widget_notification("Internet connection is required.");
            hangupLivePhoneCall();
          }
        } else {
          widget_notification("Internet connection is required.");
          hangupLivePhoneCall();
        }
      } else {
        $("#conversation_caller_email").hide();
        $("#conversation_caller_phone").show();
        $("#video_call_page").css("display", "block");
        $(".video_call_holder").hide();
        $(".caller_details").show();
      }
    } else {
      $("#conversation_caller_email").hide();
      $("#conversation_caller_phone").show();
      $("#video_call_page").css("display", "block");
      $(".video_call_holder").hide();
      $(".caller_details").show();
    }
  } catch (error) {
    console.log(error);
  }
};

// VIDEO CALLING

// CHECK NETWORK CONNECTION
if (typeof Offline != "undefined") {
  Offline.on("up", function () {
    console.log("Internet network up");
    $(".converse_btn").removeClass("inactive_btn");
    setTimeout(() => {
      startRTMClient();
    }, 3000);
  });

  Offline.on("down", function () {
    console.log("Internet network down");
    $(".converse_btn").addClass("inactive_btn");
    endCall();
  });
}

function extractDomain(hostname) {
  hostname = hostname.replace(/^.*:\/\//i, "").replace("www.", "");
  const tld = domain_tld_json;
  const re = new RegExp(`(${tld.join("|").replace(".", "\\.")})$`);
  return hostname
    .replace(re, "")
    .replace(/\.$/, "")
    .replace(/^(\w+\.)*/, "");
}

let setCallerDetails = () => {
  let current_website = new URL(
    window.location != window.parent.location
      ? document.referrer
      : document.location.href
  ).hostname;
  let storage_name =
    "cubeet_conversation_caller_" + extractDomain(current_website);
  let converation_caller_info = {
    name: $("#conversation_caller_name").val(),
    email: $("#conversation_caller_email").val(),
    phone: $("#conversation_caller_phone").val(),
    country: empty(user_country) ? "" : user_country,
    website: empty(current_website) ? "" : current_website,
  };

  // send conversation info

  if ($("#conversation_caller_name").is(":visible") === true) {
    if (empty(converation_caller_info.name)) {
      widget_notification("Name can't be left empty");
      return;
    }
  }

  if ($("#conversation_caller_email").is(":visible") === true) {
    if (empty(converation_caller_info.email)) {
      widget_notification("Email can't be left empty");
      return;
    } else {
      if (validateEmail(converation_caller_info.email) === false) {
        widget_notification("Email is not a valid address");
        return;
      }
    }
  }

  if ($("#conversation_caller_phone").is(":visible") === true) {
    if (empty(converation_caller_info.phone)) {
      widget_notification("Email can't be left empty");
      return;
    } else {
      if (validateEmail(converation_caller_info.phone) === false) {
        widget_notification("Email is not a valid address");
        return;
      }
    }
  }

  // if ($("#conversation_caller_phone").is(":visible") === true) {
  //     if(empty(converation_caller_info.phone)){
  //         widget_notification("Phone can't be left empty")
  //         return;
  //     }else{
  //         if(validatePhone(converation_caller_info.phone) === false){
  //             widget_notification("Phone is not valid; i.e: +1234567890")
  //             return;
  //         }
  //     }
  // }

  rtc.caller_info = converation_caller_info;

  var last_converation_caller_info = JSON.parse(getStorage(storage_name));
  if (!empty(last_converation_caller_info)) {
    converation_caller_info = {
      ...last_converation_caller_info,
      ...converation_caller_info,
    };
  }
  setStorage(
    storage_name.toString(),
    JSON.stringify(converation_caller_info),
    3000000000
  );

  setTimeout(() => {
    if (rtc.converse == "audio" || rtc.converse == "video") {
      $(".remote_caller_name").text(
        rtc.caller_info.website.substring(0, 15) + "..."
      );
      $(".video_call_holder").show();
      $(".caller_details").hide();
      startCall();
    }

    if (rtc.converse == "chat") {
      $(".video_call_holder").show();
      $(".caller_details").hide();
      openChatConverse();
    }

    if (rtc.converse == "phone_call") {
      $(".video_call_holder").show();
      $(".caller_details").hide();

      openLivePhoneCall();
    }

    if (rtc.converse == "sms") {
      $(".video_call_holder").show();
      $(".caller_details").hide();
      openLiveSMS();
    }
  }, 500);

  saveAudienceData(
    converation_caller_info.name,
    converation_caller_info.email,
    converation_caller_info.phone,
    converation_caller_info.country
  );
};

let closeConverse = () => {
  endCall();
};

// OPEN MESSAGING WINDOW
let openChatConverse = (collet_user_details = true) => {
  if (call_level != "server") {
    retreiveMessageHistory();
  }

  rtc.converse = "chat";
  $(".audio_only_call").hide();
  $(".sms_view").hide();
  $(".phone_call_view").hide();
  $("#video_call_page").css("display", "block");
  $(".messages_list_holder").show();
  $("[video_call_div]").hide();
  $(".video_call_actions").hide();
  $(".message_text_box").css("display", "flex");

  if (call_level != "server") {
    if ($(".messages_list_block").html().length < 1) {
      $(".video_call_connecting").css("display", "flex");
      $(".connecting_call_text").html(`
            No conversation on this site yet, type a message and click the send <svg style="width: 20px; margin-top: 0px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <line x1="10" y1="14" x2="21" y2="3" />
            <path d="M21 3l-6.5 18a0.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a0.55 .55 0 0 1 0 -1l18 -6.5" />
            </svg> button to start.`);
    }
  }

  if (collet_user_details == true) {
    var current_website = new URL(
      window.location != window.parent.location
        ? document.referrer
        : document.location.href
    ).hostname;
    var storage_name =
      "cubeet_conversation_caller_" + extractDomain(current_website);
    var last_converation_caller_info = JSON.parse(getStorage(storage_name));
    if (!empty(last_converation_caller_info)) {
      rtc.caller_info = last_converation_caller_info;
      $(".video_call_holder").show();
      $(".caller_details").hide();
    } else {
      $("#conversation_caller_email").show();
      $("#conversation_caller_phone").hide();
      $(".video_call_holder").hide();
      $(".caller_details").show();
    }
  } else {
    $(".video_call_holder").show();
    $(".caller_details").hide();
  }
};

// OPEN VIDEO WINDOW
let openVideoConverse = (collet_user_details = true) => {
  rtc.converse = "video";
  $(".sms_view").hide();
  $(".phone_call_view").hide();
  $("#video_call_page").css("display", "block");
  $(".messages_list_holder").hide();
  $("[video_call_div]").css("display", "flex");
  $(".video_call_actions").show();
  $(".message_text_box").hide();
  $(".connecting_call_text").html(`
    Video call mode! click the <svg style="width: 20px; margin-top: -5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
    <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />
    </svg> button below to start.`);
  $(".audio_only_call").hide();
  $(".video_call_connecting").show();
  $(".remote_call_video_holder").show();
  $(".avatar_only_holder").css({
    right: "20px",
    "justify-content": "flex-start",
  });
  $(".video_timer").css({ "justify-content": "flex-start" });

  if (collet_user_details == true) {
    var current_website = new URL(
      window.location != window.parent.location
        ? document.referrer
        : document.location.href
    ).hostname;
    var storage_name =
      "cubeet_conversation_caller_" + extractDomain(current_website);
    var last_converation_caller_info = JSON.parse(getStorage(storage_name));
    if (!empty(last_converation_caller_info)) {
      rtc.caller_info = last_converation_caller_info;
      $(".remote_caller_name").text(
        rtc.caller_info.website.substring(0, 15) + "..."
      );
      $(".video_call_holder").show();
      $(".caller_details").hide();
      startCall();
    } else {
      $("#conversation_caller_email").show();
      $("#conversation_caller_phone").hide();
      $(".video_call_holder").hide();
      $(".caller_details").show();
    }
  } else {
    $(".video_call_holder").show();
    $(".caller_details").hide();
  }
};

$(document).on("click", ".agora_inactive_btn", function () {
  widget_notification("Agora application not connected");
});

$(document).on("click", ".twilio_inactive_btn", function () {
  widget_notification("Twilio application not connected");
});

// OPEN AUDIO WINDOW
let openAudioConverse = (collet_user_details = true) => {
  rtc.converse = "audio";
  $(".sms_view").hide();
  $(".phone_call_view").hide();
  $("#video_call_page").css("display", "block");
  $(".messages_list_holder").hide();
  $("[video_call_div]").css("display", "flex");
  $(".video_call_actions").show();
  $(".message_text_box").hide();
  $(".unmuteVideoBtn").show();
  $(".muteVideoBtn").hide();
  $(".audio_only_call").css("display", "flex");
  $(".remote_call_video_holder").hide();
  $(".avatar_only_holder").css({
    right: "20px",
    display: "flex",
    "justify-content": "center",
  });
  $(".video_timer").css({ "justify-content": "center" });
  $(".connecting_call_text").html(`
    Audio only mode! Click the <svg style="width: 20px; margin-top: -5px;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="2" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
    <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />
    </svg> button below to start.`);
  $(".audio_only_call").show();
  $(".video_call_connecting").hide();

  if (collet_user_details == true) {
    var current_website = new URL(
      window.location != window.parent.location
        ? document.referrer
        : document.location.href
    ).hostname;
    var storage_name =
      "cubeet_conversation_caller_" + extractDomain(current_website);
    var last_converation_caller_info = JSON.parse(getStorage(storage_name));
    if (!empty(last_converation_caller_info)) {
      rtc.caller_info = last_converation_caller_info;
      $(".remote_caller_name").text(
        rtc.caller_info.website.substring(0, 15) + "..."
      );
      $(".video_call_holder").show();
      $(".caller_details").hide();
      startCall();
    } else {
      $("#conversation_caller_email").show();
      $("#conversation_caller_phone").hide();
      $(".video_call_holder").hide();
      $(".caller_details").show();
    }
  } else {
    $(".video_call_holder").show();
    $(".caller_details").hide();
  }
};

let sendMessage = () => {
  var message = $(".message_type_space").text().trim();
  if (message.length > 0) {
    $(".message_type_space").text("");
    var messageToAppend = `<div class="single_message single_message_me">
            <p class="chat_text_message">${message}</p>
            <p class="chat_text_date">${getDateTime()}</p>
        </div>`;
    $(".messages_list_block").append(messageToAppend);
    scrollBottom(".messages_list_chat");
    if (!empty(rtm_channel)) {
      var call_info_to_send = rtc.caller_info;
      call_info_to_send.callType = "chat";
      call_info_to_send.uid = old_agora_rtm_token.uid;
      call_info_to_send.edit_id = edit_id;

      var message_object = {
        sender: call_info_to_send,
        from: "me",
        text: message,
        timestamp: getDateTime(),
      };
      message_object = JSON.stringify(message_object);
      rtm_channel.sendMessage({ text: message_object });
      saveToMessagesHistory(JSON.parse(message_object));
    }
  }
};

let sendMessage_panel = () => {
  var message = $("#conversation_message").val().trim();
  if (message.length > 0) {
    $("#conversation_message").val("");
    var messageToAppend = `<li class="right">
        <div class="conversation-list">
            <div class="user-chat-content">
                <div class="ctext-wrap">
                    <div class="ctext-wrap-content">
                        <p class="mb-0">
                        ${message}
                        </p>
                        <p class="chat-time mb-0"><i class="ri-time-line align-middle"></i> <span class="align-middle">${getDateTime()}</span></p>
                    </div>
                </div>
            </div>
        </div>
    </li>`;
    $("#chats_holder").append(messageToAppend);
    $(".no_conversations_yet").hide();
    scrollToBottom();

    if (!empty(rtm_channel)) {
      var call_info_to_send = rtc.caller_info;
      call_info_to_send.callType = "chat";
      call_info_to_send.uid = old_agora_rtm_token.uid;
      call_info_to_send.edit_id = edit_id;

      var message_object = {
        sender: call_info_to_send,
        from: "you",
        text: message,
        timestamp: getDateTime(),
      };
      message_object = JSON.stringify(message_object);
      rtm_channel.sendMessage({ text: message_object });
      saveToMessagesHistory(JSON.parse(message_object));
    }
  } else {
    statusAlert("Chat response message can not be left blank", "error");
  }
};

let saveToMessagesHistory = (messageObject) => {
  var storage_name = "cubeet_last_text_conversation_" + edit_id;

  var last_saved_history = JSON.parse(getStorage(storage_name));
  if (empty(last_saved_history)) {
    last_saved_history = [];
  }
  last_saved_history.push(messageObject);
  setStorage(storage_name, JSON.stringify(last_saved_history), 3000000000);
  $(".video_call_connecting").hide();
};

let retreiveMessageHistory = () => {
  $(".messages_list_block").html("");
  var storage_name = "cubeet_last_text_conversation_" + edit_id;
  var last_saved_history = JSON.parse(getStorage(storage_name));
  if (!empty(last_saved_history)) {
    last_saved_history.forEach((singleMessageObject) => {
      if (singleMessageObject.from == "me") {
        var messageToAppend = `<div class="single_message single_message_me">
                    <p class="chat_text_message">${singleMessageObject.text}</p>
                    <p class="chat_text_date">${singleMessageObject.timestamp}</p>
                </div>`;
      } else {
        var messageToAppend = `<div class="single_message">
                    <p class="chat_text_message">${singleMessageObject.text}</p>
                    <p class="chat_text_date">${singleMessageObject.timestamp}</p>
                </div>`;
      }
      $(".messages_list_block").append(messageToAppend);
    });
    setTimeout(() => {
      scrollBottom(".messages_list_chat");
    }, 500);
  }
};

let renderMessage = (messageObject) => {
  messageObject.from = "someone";
  saveToMessagesHistory(messageObject);

  if (call_level == "server") {
    joinAudioElement.play();
  } else {
    let chat_recipient = messageObject.sender.edit_id;

    if (
      chat_recipient == rtc.caller_info.email ||
      chat_recipient == rtc.caller_info.phone
    ) {
      joinAudioElement.play();
      var messageToAppend = `<div class="single_message">
                <p class="chat_text_message">${messageObject.text}</p>
                <p class="chat_text_date">${messageObject.timestamp}</p>
            </div>`;
      $(".messages_list_block").append(messageToAppend);
      scrollBottom(".messages_list_chat");
    }

    let audience_data = {
      data: {
        token: messageObject.sender.uid,
        name: rtc.caller_info.name,
        email: empty(rtc.caller_info.email)
          ? rtc.caller_info.phone
          : rtc.caller_info.email,
        device: isMobile() ? "mobile" : "desktop",
        country: rtc.caller_info.country,
        text: messageObject.text,
        sender: messageObject.sender.uid,
      },
    };
    callAPIPost("/remote/save_flow_chats", audience_data, function (report) {});
  }
};

let startRTMClient = () => {
  if (!empty(old_agora_rtm_token)) {
    initRTMClient(old_agora_rtm_token);
  } else {
    edit_id = edit_id.toString().includes("+")
      ? edit_id
          .replace(/[^A-Za-z0-9\s+]/g, "")
          .replace(/\+/g, "_")
          .trim()
      : edit_id;
    call_level = empty(edit_id) || isNaN(edit_id) ? "server" : "client";
    var data_to_send = {
      type: "rtm",
      level: call_level,
      flow: call_level == "server" ? token : edit_id,
    };
    callAPIPost("/remote/agora_token", data_to_send, function (report) {
      if (report.status == 200) {
        if (!empty(report.data)) {
          setTimeout(() => {
            $(".converse_btn[data_name='video']").removeClass(
              "agora_inactive_btn"
            );
            $(".converse_btn[data_name='audio']").removeClass(
              "agora_inactive_btn"
            );
            $(".converse_btn[data_name='live_chat']").removeClass(
              "agora_inactive_btn"
            );
          }, 1000);

          rtc.channel = report.data.channel;
          old_agora_rtm_token = report.data;
          rtc.app_id = report.data.app_id;
          setTimeout(() => {
            agora_rtm_client = AgoraRTM.createInstance(rtc.app_id, {
              logFilter: "OFF",
            });
            initRTMClient(old_agora_rtm_token);
          }, 0);
        } else {
          $(".converse_btn[data_name='video']")
            .addClass("agora_inactive_btn")
            .css("background", "gray");
          $(".converse_btn[data_name='audio']")
            .addClass("agora_inactive_btn")
            .css("background", "gray");
          $(".converse_btn[data_name='live_chat']")
            .addClass("agora_inactive_btn")
            .css("background", "gray");
        }
      }
    });
  }
};

let initRTMClient = (data) => {
  if (!empty(agora_rtm_client)) {
    agora_rtm_client.logout();
  }
  agora_rtm_client
    .login({ token: data.token, uid: data.uid })
    .then(() => {
      handleOutput("AgoraRTM client login success");
      rtm_channel = agora_rtm_client.createChannel(rtc.channel);
      if (!empty(rtm_channel)) {
        rtm_channel.leave();
      }
      rtm_channel
        .join()
        .then(() => {
          handleOutput("channel joined");
          listen_to_rtm();
        })
        .catch((error) => {
          handleOutput("failed to join channel " + error);
          if (typeof Offline != "undefined") {
            if (Offline.state == "up") {
              console.log("retrying Channel login");
              setTimeout(() => {
                startRTMClient();
              }, 3000);
            }
          } else {
            console.log("retrying Channel login");
            setTimeout(() => {
              startRTMClient();
            }, 3000);
          }
        });
    })
    .catch((err) => {
      handleOutput("AgoraRTM client login failure " + err);
      if (typeof Offline != "undefined") {
        if (Offline.state == "up") {
          console.log("retrying RTM login");
          setTimeout(() => {
            startRTMClient();
          }, 3000);
        }
      } else {
        console.log("retrying Channel login");
        setTimeout(() => {
          startRTMClient();
        }, 3000);
      }
    });
};

let initRTCClient = (callback) => {
  AgoraRTC.Logger.setLogLevel(AgoraRTC.Logger.ERROR);
  agora_rtc_client = AgoraRTC.createClient({
    mode: rtc.mode,
    codec: rtc.codec,
  });

  agora_rtc_client.init(
    rtc.app_id,
    function (callback) {
      console.log("Successfully initialized client.");
    },
    function (err) {
      console.log("failed to initialize client " + err);
    }
  );

  agroa_rtc_screen_client = AgoraRTC.createClient({
    mode: rtc.mode,
    codec: rtc.codec,
  });

  agroa_rtc_screen_client.init(
    rtc.app_id,
    function (callback) {
      console.log("Successfully initialized client.");
    },
    function (err) {
      console.log("failed to initialize client " + err);
    }
  );

  callback(true);
};

let handleOutput = (output) => {
  console.log(output);
};

// Add video streams to the container.
var remoteContainer = document.getElementById("remote_video");
let addVideoStream = (streamId) => {
  $(".disable_action_btns").removeClass("disable_class");

  var streamDiv = document.createElement("div");
  streamDiv.id = streamId;
  streamDiv.classList.add("remote_stream_video_holder");
  streamDiv.style.transform = "rotateY(180deg)";
  streamDiv.style.backgroundColor = "transparent";

  remoteContainer.appendChild(streamDiv);
  $(".disable_action_btns").removeClass("disable_action_btns");
  $(".video_call_connecting").css("display", "none");

  setTimeout(() => {
    $(".remote_stream_video_holder video").css("object-fit", "cover");
    // $(".remote_stream_video_holder").children()[0].css("background-color", "transparent");
  }, 300);

  joinAudioElement.play();
  startTimer();
};

// Remove the video stream from the container.
let removeVideoStream = (streamId) => {
  var remDiv = document.getElementById(streamId);
  if (remDiv) {
    $(".disable_action_btns").addClass("disable_class");
    remDiv.parentNode.removeChild(remDiv);
    leaveAudioElement.play();
    $(".video_call_connecting").css("display", "flex");
    stopTimer();
    $(".connecting_call_text").text(
      "Recipient has ended/left " + rtc.converse + " call."
    );
  }
  endCall();
};

// CHECK IF CAM IS PRESENT
let detectWebcam = (callback) => {
  let md = navigator.mediaDevices;
  if (!md || !md.enumerateDevices) return callback(false);
  md.enumerateDevices().then((devices) => {
    callback(devices.some((device) => "videoinput" === device.kind));
  });
};

// START VIDEO CALL
let startCall = () => {
  detectWebcam(function (response) {
    if (response === true) {
      // CHECK IF USER IS ON A CALL

      if (!empty(old_agora_rtc_token) && !empty(agora_rtc_client)) {
        joinVideoCall(old_agora_rtc_token.token);
      } else {
        initRTCClient(function (response) {
          if (response == true) {
            var data_to_send = {
              type: "rtc",
              level: call_level,
              flow: call_level == "server" ? token : edit_id,
            };
            callAPIPost("/remote/agora_token", data_to_send, function (report) {
              $(".connecting_call_text").text("Waiting...");
              if (report.status == 200) {
                console.log("agora record ", report.data);
                old_agora_rtc_token = report.data;
                joinVideoCall(old_agora_rtc_token.token);
              }
            });
          } else {
            console.log(
              "Error generating token for video/audio call connection",
              "error"
            );
          }
        });
      }
    } else {
      $(".connecting_call_text").text(
        "No camera or microphone found on this device."
      );
      widget_notification("No camera/microphone found on device.");
    }
  });
};

// JOIN VIDEO CALL
let joinVideoCall = (token) => {
  if (rtc.joined) {
    return;
  }

  incomingAudioElement.pause();
  incomingAudioElement.currentTime = 0;
  $(".connecting_call_text").text("Starting " + rtc.converse + " call...");

  $(".endVideoCallBtn").show();
  $(".startVideoCallBtn").hide();

  agora_rtc_client.join(
    token,
    rtc.channel,
    null,
    (uid) => {
      console.log("joined");
      rtc.joined = true;
      rtc.uid = uid;

      listen_to_rtc();

      rtc.localStream = AgoraRTC.createStream({
        streamID: uid,
        audio: true,
        video: rtc.converse == "video" ? true : false,
      });

      rtc.localStream.init(function () {
        rtc.localStream.play("local_video", { fit: "cover" });
        publishStream();
      });
    },
    handleOutput
  );
};

let shareScreen = async () => {
  // mute and unmute share

  var uid = 49024 + rtc.app_id; // hardcoded uid to make it easier to identify on remote clients
  screenClient = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
  screenClient.init(
    rtc.app_id,
    function () {
      console.log("AgoraRTC screenClient initialized");
    },
    function (err) {
      console.log("[ERROR] : AgoraRTC screenClient init failed", err);
    }
  );
  // keep track of the uid of the screen stream.

  // Create the stream for screen sharing.
  rtc.screenStream = AgoraRTC.createStream({
    streamID: uid,
    audio: false, // Set the audio attribute as false to avoid any echo during the call.
    video: false,
    screen: true, // screen stream
    screenAudio: true,
    mediaSource: "screen", // Firefox: 'screen', 'application', 'window' (select one)
  });
  // initialize the stream
  // -- NOTE: this must happen directly from user interaction, if called by a promise or callback it will fail.
  var data_to_send = {
    type: "rtc",
    level: call_level,
    flow: call_level == "server" ? token : edit_id,
  };

  const agora_data = new Promise((resolve, reject) => {
    callAPIPost("/remote/agora_token", data_to_send, function (report) {
      $(".connecting_call_text").text("Waiting...");
      if (report.status == 200) {
        resolve(report.data);
      }
    });
  });

  const { token } = await agora_data;

  rtc.screenStream.init(
    function () {
      screenClient.join(
        token,
        rtc.channel,
        uid,
        function (uid) {
          screenClient.publish(rtc.screenStream, function (err) {
            console.log("[ERROR] : publish screen stream error: " + err);
          });
        },
        function (err) {
          console.log("[ERROR] : join channel as screen-share failed", err);
        }
      );
    },
    function (err) {
      console.log("[ERROR] : getScreen failed", err);
    }
  );

  screenClient.on("stream-published", function (evt) {
    rtc.screen_share = true;
    console.log("Publish screen stream successfully");
    rtc.localStream = null;
  });

  screenClient.on("stopScreenSharing", function (evt) {
    console.log("screen sharing stopped", err);
  });
  screenClient.on("stream-added", function (evt) {
    console.log(" screen stream added stream added");
  });
};

let shareOrUnShareScreen = async () => {
  if (!rtc.screen_share) {
    shareScreen();
  } else {
    // unshare screen
    document.getElementById("screen_video").style.display = "block";
    screenClient.leave(
      function () {
        screenClient.unpublish(rtc.screenStream); // unpublish the screen client
      },
      function (err) {
        console.log("client leave failed ", err); //error handling
      }
    );
  }
};
// END VIDEO CALL
function endCall() {
  if (call_level == "server") {
    $(".call_modal_holder").hide();
    $(".floating_call_notice").hide();
  }

  $("#conversation_caller_email").show();
  $("#conversation_caller_phone").hide();

  openDefaultView();

  if (!empty(localInvitation)) {
    if (localInvitation.state == "RECEIVED_BY_REMOTE") {
      localInvitation.cancel();
    }
  }
  incomingAudioElement.pause();
  incomingAudioElement.currentTime = 0;

  $(".audio_only_call").hide();
  $(".disable_action_btns").addClass("disable_class");
  $(".endVideoCallBtn").hide();
  $(".startVideoCallBtn").show();
  $(".remote_caller_name").text("");
  $(".remote_caller_email").text("");
  $(".remote_caller_location").text("");

  disconnectStream();
  stopTimer();
}

// DISCONNECT STREAM
function disconnectStream() {
  if (!empty(agora_rtc_client)) {
    agora_rtc_client.leave(
      function () {
        // stop stream
        if (rtc.localStream.isPlaying()) {
          rtc.localStream.stop();
        }
        // close stream
        rtc.localStream.close();
        for (let i = 0; i < rtc.remoteStream.length; i++) {
          var stream = rtc.remoteStream.shift();
          var streamId = String(stream.getId());
          if (stream.isPlaying()) {
            stream.stop();
          }
          removeVideoStream(streamId);
        }
        rtc.localStream = null;
        rtc.remoteStream = [];
        agora_rtc_client = null;
        old_agora_rtc_token = null;
        rtc.published = false;
        rtc.joined = false;
        rtc.uid = null;
      },
      function (err) {
        handleOutput;
      }
    );
  }
}

var seconds = 0,
  minutes = 0,
  hours = 0,
  time_spent_timeout;
let add = () => {
  seconds++;
  if (seconds >= 60) {
    seconds = 0;
    minutes++;
  }
  var time_spent =
    (minutes ? (minutes > 9 ? minutes : "0" + minutes) : "00") +
    ":" +
    (seconds > 9 ? seconds : "0" + seconds);
  $(".timer_count").text(time_spent);
  startTimer();
};

let startTimer = () => {
  time_spent_timeout = setTimeout(add, 1000);
};

let stopTimer = () => {
  clearTimeout(time_spent_timeout);
  seconds = 0;
  minutes = 0;
  hours = 0;
  $(".timer_count").text("00:00");
};

let startVideoCall = () => {
  openVideoConverse(true);
};

let startAudioCall = () => {
  openAudioConverse(true);
};

// ACCEPT A CALL
let acceptCall = () => {
  endCall();
  setTimeout(() => {
    remoteInvitation && remoteInvitation.accept();
    startCall();
    if (call_level == "server") {
      $(".video_call_holder").show();
      $(".call_modal_holder").show();
      $(".floating_call_notice").hide();
      if (rtc.converse == "audio") {
        openAudioConverse(false);
        $(".call_modal_holder").css({ width: "360px", height: "280px" });
        $(".video_call_actions").css({ width: "91%", left: "10px" });
      } else {
        openVideoConverse(false);
        $(".call_modal_holder").css({ width: "700px", height: "500px" });
        $(".video_call_actions").css({ width: "50%", left: "unset" });
      }
    }
  }, 200);
};

// REFUSE A CALL
let refuseCall = () => {
  remoteInvitation && remoteInvitation.refuse();
  if (call_level == "server") {
    $(".call_modal_holder").hide();
    $(".floating_call_notice").hide();
  }
};

// PUBLISH STREAM
let publishStream = () => {
  if (rtc.published) {
    return;
  }
  var oldState = rtc.published;

  // Create LocalInvitation
  if (call_level != "server") {
    localInvitationEvents();
  }

  agora_rtc_client.publish(rtc.localStream, function (err) {
    rtc.published = oldState;
    handleOutput(err);
  });

  rtc.published = true;
};

// UNPUBLISH STREAM
let unpublishStream = (callback) => {
  if (!rtc.published) {
    return;
  }
  var oldState = rtc.published;
  agora_rtc_client.unpublish(rtc.localStream, function (err) {
    rtc.published = oldState;
    handleOutput(err);
  });
  disconnectStream();
  callback(true);
};

let muteOrUnmuteCallAudio = () => {
  if (rtc.audioIsMute) {
    rtc.localStream.unmuteAudio();
    rtc.audioIsMute = false;
    $(".unmuteAudioBtn").hide();
    $(".muteAudioBtn").show();
    widget_notification("Your call audio is unmuted");
  } else {
    rtc.localStream.muteAudio();
    rtc.audioIsMute = true;
    $(".unmuteAudioBtn").show();
    $(".muteAudioBtn").hide();
    widget_notification("Your call audio is muted");
  }
};

let muteOrUnmuteCallVideo = () => {
  if (rtc.videoIsMute) {
    rtc.localStream.unmuteVideo();
    rtc.videoIsMute = false;
    $(".unmuteVideoBtn").hide();
    $(".muteVideoBtn").show();
    widget_notification("Your call video is unmuted");
  } else {
    rtc.localStream.muteVideo();
    rtc.videoIsMute = true;
    $(".unmuteVideoBtn").show();
    $(".muteVideoBtn").hide();
    widget_notification("Your call video is unmuted");
  }
};

let listen_to_rtc = () => {
  agora_rtc_client.on("error", (err) => {
    handleOutput(err);
  });

  // Occurs when peer leaves channel
  agora_rtc_client.on("peer-leave", function (evt) {
    var streamId = String(evt.uid);
    let streams = rtc.remoteStream.filter((e) => streamId !== e.getId());
    let peerStream = rtc.remoteStream.find((e) => streamId === e.getId());
    if (peerStream && peerStream.isPlaying()) {
      peerStream.stop();
    }
    rtc.remoteStream = streams;
    if (streamId !== rtc.uid) {
      removeVideoStream(streamId);
    }
  });

  // Occurs when the local stream is published.
  agora_rtc_client.on("stream-published", function (evt) {
    console.log("stream published success");
  });

  // Occurs when the remote stream is added.
  agora_rtc_client.on("stream-added", function (evt) {
    var remoteStream = evt.stream;
    var streamId = String(remoteStream.getId());
    if (streamId !== rtc.uid) {
      if ($("#remote_video").is(":empty")) {
      } else {
        document.getElementById("screen_video").style.display = "block";
        remoteStream.play("screen_video");
        console.log("the video is not empty");
      }

      agora_rtc_client.subscribe(remoteStream, function (err) {
        console.log("stream subscribe failed", err);
      });
    }
  });

  // Occurs when a user subscribes to a remote stream.
  agora_rtc_client.on("stream-subscribed", function (evt) {
    console.log("subscribe to remote video");
    remoteStream = evt.stream;
    var streamId = String(remoteStream.getId());
    addVideoStream(streamId);
    $(".video_call_connecting").css("display", "none");
    remoteStream.play(streamId, function (err) {
      if (err && err.status !== "aborted") {
        document.querySelector("#" + streamId).onclick = function () {
          remoteStream
            .resume()
            .then(function (result) {
              console.log("Resume succeeds: " + result);
            })
            .catch(function (reason) {
              console.log("Resume fails: " + reason);
            });
        };
      }
    });
  });

  // Occurs when the remote stream is removed; for example, a peer user calls Client.unpublish.
  agora_rtc_client.on("stream-removed", function (evt) {
    remoteStream = evt.stream;
    var streamId = String(remoteStream.getId());
    if (remoteStream.isPlaying()) {
      remoteStream.stop();
    }
    rtc.remoteStream = rtc.remoteStream.filter(function (stream) {
      return String(stream.getId()) !== streamId;
    });
    removeVideoStream(streamId);
  });

  agora_rtc_client.on("mute-audio", function (evt) {
    console.log("muted audio" + evt.uid);
    widget_notification("Other person's audio is muted");
  });

  agora_rtc_client.on("unmute-audio", function (evt) {
    console.log("muted audio" + evt.uid);
    widget_notification("Other person's audio is unmuted");
  });

  agora_rtc_client.on("mute-video", function (evt) {
    $("#player_" + evt.uid).css("background-color", "transparent");
    $("#video" + evt.uid).css("display", "none");
    $(".audio_only_call").css("display", "flex");
    widget_notification("Other person's video is muted");
  });

  agora_rtc_client.on("unmute-video", function (evt) {
    $("#player_" + evt.uid).css("background-color", "transparent");
    $("#video" + evt.uid).css("display", "unset");
    $(".audio_only_call").hide();
    widget_notification("Other person's video is unmuted");
  });
};

let listen_to_rtm = () => {
  rtm_channel.on("ChannelMessage", (message_object) => {
    message_object = JSON.parse(message_object.text);
    renderMessage(message_object);
    setTimeout(() => {
      incoming_conversation("chat", message_object);
    }, 500);
  });

  remoteInvitationEvents();
};

let localInvitationEvents = () => {
  var call_info_to_send = rtc.caller_info;
  call_info_to_send.callType = rtc.converse;
  call_info_to_send.uid = old_agora_rtm_token.uid;
  call_info_to_send.edit_id = edit_id;
  localInvitation = agora_rtm_client.createLocalInvitation(rtc.channel);
  localInvitation.channelId = rtc.channel;
  localInvitation.content = call_info_to_send;
  localInvitation.send();

  //Local monitoring and inviting peers
  localInvitation.on("LocalInvitationReceivedByPeer", () => {
    $(".connecting_call_text").text(
      "Waiting for recipient to answer your " + rtc.converse + " call."
    );
  });

  //Call invitation accepted
  localInvitation.on("LocalInvitationAccepted", () => {
    joinAudioElement.play();
    if (rtc.converse == "audio") {
      $(".connecting_call_text").hide();
      $(".audio_waveform").show();
    }
    widget_notification("Receiver accepted call invitation");
  });

  //Local call invitation refused
  localInvitation.on("LocalInvitationRefused", () => {
    leaveAudioElement.play();
    endCall();
    $(".connecting_call_text").text(
      "Recipient rejected your " + rtc.converse + " call."
    );
    widget_notification("Receiver refused call invitation");
    let sequence_url = $("#converse_block").attr("sequence_url");
    if (!empty(sequence_url)) {
      window.open(sequence_url, "_self");
    }
  });

  //Local call was'nt picked up
  localInvitation.on("LocalInvitationFailure", (err) => {
    leaveAudioElement.play();
    endCall();
    $(".connecting_call_text").text(
      "Recipient didn't answer your " + rtc.converse + " call."
    );
    widget_notification("Receiver didn't answer your call");
    let sequence_url = $("#converse_block").attr("sequence_url");
    if (!empty(sequence_url)) {
      window.open(sequence_url, "_self");
    }
  });
};

let remoteInvitationEvents = () => {
  //Remote client receives call invitation
  agora_rtm_client.on("RemoteInvitationReceived", (remoteInvite) => {
    remoteInvitation = remoteInvite;

    incoming_conversation(
      remoteInvite._content.callType,
      remoteInvite._content
    );

    //The caller has cancelled the call invitation
    remoteInvitation.on("RemoteInvitationCanceled", () => {
      incomingAudioElement.pause();
      incomingAudioElement.currentTime = 0;
      leaveAudioElement.play();
      if (call_level == "server") {
        $(".call_modal_holder").hide();
        $(".floating_call_notice").hide();
      }
      console.log("The call invitation was cancelled");
    });

    //Accepted call invitation successfully
    remoteInvitation.on("RemoteInvitationAccepted", () => {
      incomingAudioElement.pause();
      incomingAudioElement.currentTime = 0;
      joinAudioElement.play();
      if (call_level == "server") {
        $(".call_modal_holder").show();
        $(".floating_call_notice").hide();
      }
      if (rtc.converse == "audio") {
        $(".connecting_call_text").hide();
        $(".audio_waveform").show();
      }
      console.log("Accepted incoming calls");
    });

    //Call invitation rejected successfully
    remoteInvitation.on("RemoteInvitationRefused", () => {
      incomingAudioElement.pause();
      incomingAudioElement.currentTime = 0;
      leaveAudioElement.play();
      if (call_level == "server") {
        $(".call_modal_holder").hide();
        $(".floating_call_notice").hide();
      }
      console.log("The call invitation has been declined");
    });

    //Call invitation process failed
    remoteInvitation.on("RemoteInvitationFailure", () => {
      incomingAudioElement.pause();
      incomingAudioElement.currentTime = 0;
      leaveAudioElement.play();
      if (call_level == "server") {
        $(".call_modal_holder").hide();
        $(".floating_call_notice").hide();
      }
      console.log("Call ended you did not answer");
    });
  });
};
// INCOMING CONVERSATION
let incoming_conversation = (type, data) => {
  switch (type) {
    case "chat":
      renderMessageFloat(data);
      break;
    case "video":
      rtc.converse = "video";
      incomingAudioElement.play();
      renderCallFloat(data);
      $(".remote_caller_name").text(ucwords(data.name));
      $(".remote_caller_website").text(data.website);
      break;
    case "audio":
      rtc.converse = "audio";
      incomingAudioElement.play();
      renderCallFloat(data);
      $(".remote_caller_name").text(ucwords(data.name));
      $(".remote_caller_website").text("");
      break;
  }
};

let saveAudienceData = (name, email, phone, country) => {
  let audience_data = {
    data: {
      token: "",
      flow: edit_id,
      name: name,
      email: email,
      phone: phone,
      device: isMobile() ? "mobile" : "desktop",
      country: country,
      source: "",
    },
  };
  callAPIPost(
    "/remote/save_flow_audience",
    audience_data,
    function (report) {}
  );
};

let feedback_recorder;

let feed_video;
let sendRecordedVideoFeedback = () => {
  if (
    !empty($("#video_sender_email").val()) &&
    !empty($("#video_sender_name").val())
  ) {
    let sequence_url = $("#feedback_block").attr("sequence_url");
    if (!empty(sequence_url)) {
      window.open(sequence_url, "_self");
    } else {
      $("#thank_you_page").show();
      $("#video_feedback").hide();
    }

    var video_blob = feedback_recorder.getBlob();
    var mp4_blob = new Blob([video_blob], { type: "video/mp4" });
    var video_url = URL.createObjectURL(mp4_blob);
    blobToDataURL(mp4_blob, function (dataURL) {
      feedback_recorder.destroy();
      feedback_recorder = null;

      var data_to_send = {
        token: "",
        flow: edit_id,
        file: dataURL,
        extension: "mp4",
        size: parseFloat(bytesToSize(video_blob.size)),
        type: "video",
      };

      callAPIPost("/remote/upload_file", data_to_send, function (report) {
        if (report.status == 200) {
          let my_country = empty(user_country) ? "" : user_country;

          // SAVING INTERACTION
          let interaction_object = {
            type: "video feedback",
            title: $("#video_feedback_title").text().trim(),
            response: [
              { name: "name", value: $("#video_sender_name").val() },
              { name: "email", value: $("#video_sender_email").val() },
              { name: "answer", value: report.data },
            ],
          };
          var interaction_data = {
            data: {
              token: "",
              flow: edit_id,
              interaction: JSON.stringify(interaction_object),
              device: isMobile() ? "mobile" : "desktop",
              country: my_country,
            },
          };

          callAPIPost(
            "/remote/save_flow_interaction",
            interaction_data,
            function (report) {}
          );

          // SAVING AUDIENCE
          let audience_object = {
            token: "",
            flow: edit_id,
            name: $("#video_sender_name").val(),
            email: $("#video_sender_email").val(),
            phone: "",
            device: isMobile() ? "mobile" : "desktop",
            country: my_country,
            source: "engage",
          };

          if (!empty(audience_object.email) || !empty(audience_object.phone)) {
            let audience_data = {
              data: audience_object,
            };
            callAPIPost(
              "/remote/save_flow_audience",
              audience_data,
              function (report) {}
            );
          }
        } else {
          statusAlert(
            "Uh uh! an error was encountered while uploading file.",
            "error"
          );
        }
      });
    });
  }
};

let feedbackVideoRecord = () => {
  $("#video_feedback").show();
  let video_tag = $("#presenter_video")[0];
  if (!empty(video_tag)) {
    video_tag.pause();
  }
  feed_video = document.getElementById("feedback_video");
  var editor_height = Number(
    $("#editor-wrapper").css("height").replace("px", "")
  );
  var editor_width = Number(
    $("#editor-wrapper").css("width").replace("px", "")
  );

  if (hasGetUserMedia()) {
    captureCamera(function (camera) {
      feed_video.muted = true;
      feed_video.volume = 0;
      feed_video.srcObject = camera;
      feed_video.controls = false;

      feedback_recorder = RecordRTC(camera, {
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
      feedback_recorder.startRecording();
      feedback_recorder.camera = camera;
    });
  } else {
    alert("User media is not supported by your browser");
  }
};

let stopRecordedVideoFeedback = (initiation = true) => {
  if (!empty(feedback_recorder)) {
    if (!empty(feedback_recorder)) {
      feedback_recorder.stopRecording();
    }

    if (feedback_recorder.camera && feedback_recorder.camera.id) {
      feedback_recorder.camera.getTracks().forEach((track) => track.stop());
      feedback_recorder.camera.stop();
    }

    if (initiation) {
      feed_video.src = feed_video.srcObject = null;
      $("#video_feedback").css("background", "var(--main_color)");

      $("#video_sender_details").show();
      $("#video_feedback_stop_record").hide();
    }
  } else {
    $("#video_feedback").hide();
  }
};

let feed_audio;
let sendRecordedAudioFeedback = () => {
  if (
    !empty($("#audio_sender_email").val()) &&
    !empty($("#audio_sender_name").val())
  ) {
    let sequence_url = $("#feedback_block").attr("sequence_url");
    if (!empty(sequence_url)) {
      window.open(sequence_url, "_self");
    } else {
      $("#thank_you_page").show();
      $("#audio_feedback").hide();
    }

    var audio_blob = feedback_recorder.getBlob();
    var mp3_blob = new Blob([audio_blob], { type: "audio/mp3" });

    var audio_url = URL.createObjectURL(mp3_blob);
    blobToDataURL(mp3_blob, function (dataURL) {
      feedback_recorder.destroy();
      feedback_recorder = null;

      var data_to_send = {
        token: "",
        flow: edit_id,
        file: dataURL,
        extension: "mp3",
        size: parseFloat(bytesToSize(audio_blob.size)),
        type: "audio",
      };

      callAPIPost("/remote/upload_file", data_to_send, function (report) {
        if (report.status == 200) {
          let my_country = empty(user_country) ? "" : user_country;

          // SAVING INTERACTION
          let interaction_object = {
            type: "audio feedback",
            title: $("#audio_feedback_title").text().trim(),
            response: [
              { name: "name", value: $("#audio_sender_name").val() },
              { name: "email", value: $("#audio_sender_email").val() },
              { name: "answer", value: report.data },
            ],
          };
          var interaction_data = {
            data: {
              token: "",
              flow: edit_id,
              interaction: JSON.stringify(interaction_object),
              device: isMobile() ? "mobile" : "desktop",
              country: my_country,
            },
          };

          callAPIPost(
            "/remote/save_flow_interaction",
            interaction_data,
            function (report) {}
          );

          // SAVING AUDIENCE
          let audience_object = {
            token: "",
            flow: edit_id,
            name: $("#audio_sender_name").val(),
            email: $("#audio_sender_email").val(),
            phone: "",
            device: isMobile() ? "mobile" : "desktop",
            country: my_country,
            source: "engage",
          };

          if (!empty(audience_object.email) || !empty(audience_object.phone)) {
            let audience_data = {
              data: audience_object,
            };
            callAPIPost(
              "/remote/save_flow_audience",
              audience_data,
              function (report) {}
            );
          }
        } else {
          statusAlert(
            "Uh uh! an error was encountered while uploading file.",
            "error"
          );
        }
      });
    });
  }
};

let feedbackAudioRecord = () => {
  $("#audio_feedback").show();
  let video_tag = $("#presenter_video")[0];
  if (!empty(video_tag)) {
    video_tag.pause();
  }
  feed_audio = document.getElementById("feedback_audio");
  var editor_height = Number(
    $("#editor-wrapper").css("height").replace("px", "")
  );
  var editor_width = Number(
    $("#editor-wrapper").css("width").replace("px", "")
  );

  if (hasGetUserMedia()) {
    captureMicrophone(function (microphone) {
      feed_audio.muted = true;
      feed_audio.volume = 0;
      feed_audio.srcObject = microphone;
      feed_audio.controls = false;

      feedback_recorder = RecordRTC(microphone, {
        recorderType: MediaStreamRecorder,
        mimeType: "audio/webm",
        audioBitsPerSecond: 2097152,
        type: "audio",
        disableLogs: true,
        checkForInactiveTracks: true,
        video: {
          width: editor_width,
          height: editor_height,
        },
      });
      feedback_recorder.startRecording();
      feedback_recorder.microphone = microphone;
    });
  } else {
    alert("User media is not supported by your browser");
  }
};

let stopRecordedAudioFeedback = (initiation = true) => {
  if (!empty(feedback_recorder)) {
    if (!empty(feedback_recorder)) {
      feedback_recorder.stopRecording();
    }

    if (feedback_recorder.microphone && feedback_recorder.microphone.id) {
      feedback_recorder.microphone.getTracks().forEach((track) => track.stop());
      feedback_recorder.microphone.stop();
    }

    if (initiation) {
      feed_audio.src = feed_audio.srcObject = null;
      $("#audio_feedback").css("background", "var(--main_color)");

      $("#audio_sender_details").show();
      $("#audio_feedback_stop_record").hide();
    }
  } else {
    $("#audio_feedback").hide();
  }
};

let sendTextFeedback = () => {
  if (
    !empty($("#text_message").val()) &&
    !empty($("#text_sender_email").val()) &&
    !empty($("#text_sender_name").val())
  ) {
    let sequence_url = $("#feedback_block").attr("sequence_url");

    if (!empty(sequence_url)) {
      window.open(sequence_url, "_self");
    } else {
      $("#thank_you_page").show();
      $("#text_feedback").hide();
    }

    let my_country = empty(user_country) ? "" : user_country;

    // SAVING INTERACTION
    let interaction_object = {
      type: "text feedback",
      title: $("#text_feedback_title").text().trim(),
      response: [
        { name: "name", value: $("#text_sender_name").val() },
        { name: "email", value: $("#text_sender_email").val() },
        { name: "answer", value: $("#text_message").val() },
      ],
    };
    var interaction_data = {
      data: {
        token: "",
        flow: edit_id,
        interaction: JSON.stringify(interaction_object),
        device: isMobile() ? "mobile" : "desktop",
        country: my_country,
      },
    };

    callAPIPost(
      "/remote/save_flow_interaction",
      interaction_data,
      function (report) {
        console.log("showing response fron callAPIPost", report);
      }
    );

    // SAVING AUDIENCE
    let audience_object = {
      token: "",
      flow: edit_id,
      name: $("#text_sender_name").val(),
      email: $("#text_sender_email").val(),
      phone: "",
      device: isMobile() ? "mobile" : "desktop",
      country: my_country,
      source: "engage",
    };

    if (!empty(audience_object.email) || !empty(audience_object.phone)) {
      let audience_data = {
        data: audience_object,
      };
      callAPIPost(
        "/remote/save_flow_audience",
        audience_data,
        function (report) {}
      );
    }
  }
};

let sendFeedbackText = () => {
  $("#text_feedback").show();
  let video_tag = $("#presenter_video")[0];
  if (!empty(video_tag)) {
    video_tag.pause();
  }
};

let closeThankYouPage = () => {
  $("#thank_you_page").hide();
  $("#text_feedback").hide();
  $("#video_feedback").hide();
  $("#audio_feedback").hide();
};

let cancelFeedback = () => {
  $("#thank_you_page").hide();
  $("#text_feedback").hide();
  $("#video_feedback").hide();
  $("#audio_feedback").hide();
  stopRecordedVideoFeedback(false);
  stopRecordedAudioFeedback(false);
};

// INSERTED CODES
// SWITCH VIDEO CALL VIDEO

// get the list of boxes to switch with
let screen_switches = ["local_video", "remote_video", "screen_video"];

screen_switches.forEach((screen) => {
  let selected = document.getElementById(screen);
  selected.onclick = function (e) {
    console.log(screen);
    console.log(selected.classList.contains("me_video_holder"));

    if (selected.classList.contains("me_video_holder")) {
      console.log("this is the me_video_holder class ");
    } else {
      let current_me_video = document.querySelector(".me_video_holder");
      let selected_class = selected.classList[0];
      current_me_video.className = selected_class;

      selected.className = "me_video_holder";
    }
  };
});
