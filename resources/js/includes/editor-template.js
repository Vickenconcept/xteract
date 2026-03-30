
const brickElements = {
    text: '<div style="width: 200px; height: inherit; font-size:20px" blocks_is="brick" active_block_type="text" class="editor_target_element active_editor_target_element">Add Text Here</div>',
    image: `<img style="background: #E1DCF9; object-fit: unset; width: 150px; height: inherit;" src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixid=MXwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80" blocks_is="brick" active_block_type="image" class="editor_target_element active_editor_target_element"/>`,
    video: `<video preload="metadata" playsinline autoplay loop style="background: #E1DCF9; object-fit: contain; width: 250px; height: inherit;" src="https://player.vimeo.com/external/174003295.hd.mp4?s=916f7f591e1621e22bcbe66abc868e45d774a6a9&profile_id=169&oauth2_token_id=57447761" blocks_is="brick" active_block_type="video" class="editor_target_element active_editor_target_element"/>`,
    shape: `<img style="object-fit: unset; width: 100px; height: inherit;" src="/templates/shapes/basic_03.0604d26e.svg" blocks_is="brick" active_block_type="shape" class="editor_target_element active_editor_target_element"/>`,
    button: `<button style="color: #ffffff; background: #3CA7FF; border-radius: 2px; cursor: pointer; line-height: normal; padding: 5px 10px; border: none; width: 150px; height: 45px; font-size: 20px; font-weight: 400; letter-spacing: 0.13px; object-fit: cover;" blocks_is="brick" active_block_type="button" class="editor_target_element active_editor_target_element">Buy now</button>`,
    emoji: `<img style="width: 80px; height: inherit;" src="/templates/emojis/smiley1f60f.png" blocks_is="brick" active_block_type="emoji" class="editor_target_element active_editor_target_element"/>`,
    giphy: `<img style="width: 150px; height: inherit;" src="https://media.giphy.com/media/eevfPxSmGYu6k/giphy.gif" blocks_is="brick" active_block_type="giphy" class="editor_target_element active_editor_target_element"/>`,
    blob: `<img style="width: 100px; height: inherit;" src="/templates/blob/sdhsjddhjsfh.svg" blocks_is="brick" active_block_type="blob" class="editor_target_element active_editor_target_element"/>`,
    audio: `<div id="audio_elem_container" style="width: 250px; height: 50px;" blocks_is="brick" active_block_type="audio" class="editor_target_element active_editor_target_element">
                <img style="width: inherit; height: inherit; object-fit: cover; pointer-events: none;" src="/templates/media/audio_wave.gif"/>
                <audio autoplay loop id="audio_elem_main" style="display:none" src="https://freesound.org/data/previews/424/424238_757812-hq.mp3"></audio>    
            </div>`,
    icon: `<img style="width: 100px; height: inherit;" src="/templates/icons/archive.svg" blocks_is="brick" active_block_type="icon" class="editor_target_element active_editor_target_element"/>`,
    sticker: `<img style="width: 120px; height: inherit;" src="/templates/stickers/glitters.png" blocks_is="brick" active_block_type="sticker" class="editor_target_element active_editor_target_element"/>`,
    gesture: `<img style="width: 120px; height: inherit;" src="/templates/gestures/djhfdjhfjdhf.png" blocks_is="brick" active_block_type="gesture" class="editor_target_element active_editor_target_element"/>`,
    illustration: `<img style="width: 100px; height: inherit;" src="/templates/illustrations/fashion1613844027959298.svg" blocks_is="brick" active_block_type="illustration" class="editor_target_element active_editor_target_element"/>`,
    frame: `<img style="width: 200px; height: inherit;" src="/templates/frames/sdghsgdhsgd.svg" blocks_is="brick" active_block_type="frame" class="editor_target_element active_editor_target_element"/>`,
    logo: `<img style="width: 100px; height: inherit;" src="/templates/logos/logo16138500781057.svg" blocks_is="brick" active_block_type="logo" class="editor_target_element active_editor_target_element"/>`,
    pattern: `<img style="width: 100px; height: inherit;" src="/templates/patterns/1.svg" blocks_is="brick" active_block_type="pattern" class="editor_target_element active_editor_target_element"/>`,
    slogan: `<div style="width: 250px; height: inherit; font-size:18px" blocks_is="brick" active_block_type="slogan" class="editor_target_element active_editor_target_element">One Fashion is better than two of something else.</div>`,
    people: `<img style="width: 100px; height: inherit;" src="/templates/people/1.png" blocks_is="brick" active_block_type="people" class="editor_target_element active_editor_target_element"/>`,
    product: `<img style="width: 100px; height: inherit;" src="/templates/products/7.png" blocks_is="brick" active_block_type="product" class="editor_target_element active_editor_target_element"/>`,
    scribble: `<img style="width: 100px; height: inherit;" src="/templates/scribbles/scribbles_16137760056400.svg" blocks_is="brick" active_block_type="scribble" class="editor_target_element active_editor_target_element"/>`,
    animoji: `<img object-fit: contain; style="width: 100px; height: inherit;" src="/templates/animojis/2294_v9gou58f95fvxtzRcwiev0PQ7qOfTH0R.gif" blocks_is="brick" active_block_type="animoji" class="editor_target_element active_editor_target_element"/>`
}

const engageElements = {
    "inquiry": `<div blocks_is="engage" active_block_type="inquiry" class="editor_target_element active_editor_target_element" style="background: #ffffff">
                    <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px; pointer-events: none;">
                        <div class="card_block_title" style="margin: 0px 0px 12px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Ask us about any worries or questions that you have.</div>
                        <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                            <input type="hidden" style="display:none" data_name="redirect_link" class="redirect_link_after_submit">
                            <input data_name="name" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Full name" type="text">
                            <input data_name="email" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Email address" type="email">
                            <input data_name="phone" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Phone number" type="text">
                            <textarea data_name="note" rows="3" style="padding: 10px !important; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Leave a note"></textarea>
                            <button class="btn btn-normal engage_data_submit bg-black" type="button" style="margin-bottom: 0px !important; width: 100%; display: flex; justify-content: center; align-items: center; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 300 !important; border: none; line-height: normal;">
                                <span style="font-weight: 500; color: #ffffff;">Send Inquiry</span>
                            </button>
                        </form>
                    </div>
                </div>`,
    "contact_us": `<div blocks_is="engage" active_block_type="contact_us" class="editor_target_element active_editor_target_element" style="background: #ffffff">
                    <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px; pointer-events: none;">
                        <div class="card_block_title" style="margin: 0px 0px 12px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">You can send us an email message in just few seconds.</div>
                        <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                            <input type="hidden" style="display:none" data_name="redirect_link" class="redirect_link_after_submit">
                            <input style="display:none" data_name="recipient" type="hidden">
                            <input data_name="name" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Full name" type="text">
                            <input data_name="email" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Email address" type="email">
                            <textarea data_name="message" rows="3" style="padding: 10px !important; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Your message here..."></textarea>
                            <button class="btn btn-normal engage_data_submit bg-black" type="button" style=" margin-bottom: 0px !important; width: 100%; display: flex; justify-content: center; align-items: center; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 300 !important; border: none; line-height: normal;">
                                <span style="font-weight: 500; color: #ffffff;">Send Message</span>
                            </button>
                        </form>
                    </div>
                </div>`,
    "callback": `<div blocks_is="engage" active_block_type="callback" class="editor_target_element active_editor_target_element" style="background: #ffffff">
                <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px; pointer-events: none;">
                    <div class="card_block_title" style="margin: 0px 0px 12px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Please fill in the form below with free times to receive a call.</div>
                    <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                        <input style="display:none" data_name="recipient" type="hidden">
                        <input type="hidden" style="display:none" data_name="redirect_link" class="redirect_link_after_submit">
                        <input data_name="name" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Full name" type="text">
                        <input data_name="phone" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Phone number" type="text">
                        <textarea data_name="note" rows="3" style="padding: 10px !important; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Please write the reason for the call back here?"></textarea>
                        <button class="btn btn-normal engage_data_submit bg-black" type="button" style=" margin-bottom: 0px !important; width: 100%; display: flex; justify-content: center; align-items: center; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 300 !important; border: none; line-height: normal;">
                            <span style="font-weight: 500; color: #ffffff;">Call Me Back</span>
                        </button>
                    </form>
                </div>
            </div>`,
    "survey": `<div blocks_is="engage" active_block_type="survey" class="editor_target_element active_editor_target_element" style="background: #ffffff">
                    <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px; pointer-events: none;">
                        <div class="card_block_title" style="margin: 0px 0px 12px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Which of the following wild animal is the biggest in size?</div>
                        <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                            <input type="hidden" style="display:none" data_name="redirect_link" class="redirect_link_after_submit">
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
                            <button class="btn btn-normal engage_data_submit bg-black" type="button" style=" margin-bottom: 0px !important; width: 100%; display: flex; justify-content: center; align-items: center; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 300 !important; border: none; line-height: normal;">
                                <span style="font-weight: 500; color: #ffffff;">Submit Answer</span>
                            </button>
                        </form>
                    </div>
                </div>`,
    "rating": `<div blocks_is="engage" active_block_type="rating" class="editor_target_element active_editor_target_element" style="background: #ffffff">
            <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px; pointer-events: none;">
                <div class="card_block_title" style="margin: 0px 0px 11px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Speak your mind and make us work better, rate our service.</div>
                <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                    <input type="hidden" style="display:none" data_name="redirect_link" class="redirect_link_after_submit">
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
                    <button class="btn btn-normal engage_data_submit bg-black" type="button" style=" margin-bottom: 0px !important; width: 100%; display: flex; justify-content: center; align-items: center; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 300 !important; border: none; line-height: normal;">
                        <span style="font-weight: 500; color: #ffffff;">Submit Rating</span>
                    </button>
                </form>
            </div>
        </div>`,
    "social": `<div blocks_is="engage" active_block_type="social" class="editor_target_element active_editor_target_element" style="background: #ffffff">
            <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px; pointer-events: none;">
                <div class="card_block_title" style="margin: 0px 0px 11px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Follow us on your favourite social media channels.</div>
                <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                    <div class="social_grid">
                        <div class="social_media_handle bg-black" data_name="facebook" title="Facebook">
                            <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-brand-facebook" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                <path d="M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3" />
                            </svg>
                        </div>
                        <div class="social_media_handle bg-black" data_name="twitter" title="Twitter">
                            <!--svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-brand-facebook" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                <path d="M22 4.01c-1 .49 -1.98 .689 -3 .99c-1.121 -1.265 -2.783 -1.335 -4.38 -.737s-2.643 2.06 -2.62 3.737v1c-3.245 .083 -6.135 -1.395 -8 -4c0 0 -4.182 7.433 4 11c-1.872 1.247 -3.739 2.088 -6 2c3.308 1.803 6.913 2.423 10.034 1.517c3.58 -1.04 6.522 -3.723 7.651 -7.742a13.84 13.84 0 0 0 .497 -3.753c-.002 -.249 1.51 -2.772 1.818 -4.013z" />
                            </svg-->
                            <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" id="Layer_1" class="icon icon-tabler icon-tabler-brand-facebook" width="44" height="44" viewBox="0 0 24 24" fill="#fff" style="enable-background:new 0 0 24 24;" xml:space="preserve"><path d="M14.095479,10.316482L22.286354,1h-1.940718l-7.115352,8.087682L7.551414,1H1l8.589488,12.231093L1,23h1.940717  l7.509372-8.542861L16.448587,23H23L14.095479,10.316482z M11.436522,13.338465l-0.871624-1.218704l-6.924311-9.68815h2.981339  l5.58978,7.82155l0.867949,1.218704l7.26506,10.166271h-2.981339L11.436522,13.338465z"/></svg>
                        </div>
                        <div class="social_media_handle bg-black" data_name="instagram"  title="Instagram">
                            <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-brand-facebook" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                <rect x="4" y="4" width="16" height="16" rx="4" />
                                <circle cx="12" cy="12" r="3" />
                                <line x1="16.5" y1="7.5" x2="16.5" y2="7.501" />
                            </svg>
                        </div>
                        <div class="social_media_handle bg-black" data_name="linkedin" title="LinkedIn">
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
        </div>`,
    "question": `<div blocks_is="engage" active_block_type="question" class="editor_target_element active_editor_target_element" style="background: #ffffff">
            <div class="card_block_cover" style="background: transparent; width: 100%; padding: 15px; pointer-events: none;">
                <div class="card_block_title" style="margin: 0px 0px 12px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px; text-align: center;">What are your tips for taking care of your mental health?</div>
                <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                    <input type="hidden" style="display:none" data_name="redirect_link" class="redirect_link_after_submit">
                    <input data_name="email" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Email address" type="email">
                    <input data_name="phone" style="border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Phone number" type="text">
                    <textarea data_name="answer" rows="3" style="background: rgb(0 0 0 / 5%) !important; padding: 10px !important; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 400 !important; border: none;" placeholder="Type your response here..."></textarea>
                    <button class="btn btn-normal engage_data_submit bg-black" type="button" style=" margin-bottom: 0px !important; width: 100%; display: flex; justify-content: center; align-items: center; border-radius: 3px !important; font-size: 16px !important; height: auto !important; font-weight: 300 !important; border: none; line-height: normal;">
                        <span style="font-weight: 500; color: #ffffff;">Submit Answer</span>
                    </button>
                </form>
            </div>
        </div>`,
    "presenter": `<div blocks_is="engage" active_block_type="presenter" class="editor_target_element active_editor_target_element">
            <div class="card_block_cover" id="presenter_block_cover" style="background: transparent; color: #2c313f; padding: 0px; width: 360px; height: 620px; border-radius: 3px; pointer-events: none;">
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
        </div>`,
    "chat": `<button style="color: #ffffff; border-radius: 2px; cursor: pointer; line-height: normal; padding: 5px 20px; border: none; width: 180px; height: 45px; font-size: 18px; font-weight: 400; letter-spacing: 0.13px; object-fit: cover;" blocks_is="engage" active_block_type="chat" class="editor_target_element active_editor_target_element bg-black">Chat with us</button>`,
    "conversation": `<div blocks_is="engage" active_block_type="conversation" id="converse_block" class="editor_target_element active_editor_target_element" style="border-radius: 3px; background: #ffffff;">
            <div class="card_block_cover" style="min-width: 290px; background: transparent; width: 100%; padding: 15px; pointer-events: none;">
                <div class="card_block_title" style="margin: 0px 0px 11px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Have more to say and want to talk more? start a conversation with us.</div>
                <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                    <div class="social_grid">
                        <div onclick="startVideoCall()" style="display: block; text-align: center; height: auto; padding: 5px 0px;" class="social_media_handle converse_btn agora_inactive_btn" data_name="video" title="Make video call">
                            <input style="display:none" data_name="video_call_channel" type="hidden">
                            <div style="display: flex; justify-content: center;">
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
                        <div onclick="startAudioCall()" style="display: block; text-align: center; height: auto; padding: 5px 0px;" class="social_media_handle converse_btn agora_inactive_btn" data_name="audio" title="Make audio call">
                            <div style="display: flex; justify-content: center;">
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
                            <div style="display: flex; justify-content: center;">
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
                        <!--div onclick="openLivePhoneCall()" style="display: block; text-align: center; height: auto; padding: 5px 0px;" class="social_media_handle converse_btn twilio_inactive_btn" data_name="phone_call" title="Make phone call">
                            <input style="display:none" data_name="phone_call_recipient" type="hidden">
                            <div style="display: flex; justify-content: center;">
                                <svg style="width: 28px; height: auto;" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                    <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />
                                </svg>
                            </div>
                            <div>
                                <span style="color: #ffffff; padding: 0; font-size: 13px;">Call</span>
                            </div>
                        </div-->
                        <div onclick="openLiveSMS()" style="display: block; text-align: center; height: auto; padding: 5px 0px;" class="social_media_handle converse_btn twilio_inactive_btn" data_name="sms" title="Send instant SMS">
                            <input style="display:none" data_name="sms_recipient" type="hidden">
                            <div style="display: flex; justify-content: center;">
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
                        <div style="display: none; text-align: center; height: auto; padding: 5px 0px;" class="social_media_handle converse_btn twilio_inactive_btn rounded" data_name="whatsapp" title="Send whatsapp message">
                            <input style="display:none" data_name="recipient_type" type="hidden">
                            <input style="display:none" data_name="whatsapp_recipient" type="hidden">
                            <div style="display: flex; justify-content: center; rounded">
                                <svg height="55px" id="Layer_1" style="enable-background:new 0 0 56.693 56.693; width: 28px; height: auto;" fill="#ffffff" version="1.1" viewBox="0 0 56.693 56.693" width="56.693px" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                                    <style type="text/css">.st0{fill-rule:evenodd;clip-rule:evenodd;}</style>
                                    <g><path class="st0" d="M46.3802,10.7138c-4.6512-4.6565-10.8365-7.222-17.4266-7.2247c-13.5785,0-24.63,11.0506-24.6353,24.6333   c-0.0019,4.342,1.1325,8.58,3.2884,12.3159l-3.495,12.7657l13.0595-3.4257c3.5982,1.9626,7.6495,2.9971,11.7726,2.9985h0.01   c0.0008,0-0.0006,0,0.0002,0c13.5771,0,24.6293-11.0517,24.635-24.6347C53.5914,21.5595,51.0313,15.3701,46.3802,10.7138z    M28.9537,48.6163h-0.0083c-3.674-0.0014-7.2777-0.9886-10.4215-2.8541l-0.7476-0.4437l-7.7497,2.0328l2.0686-7.5558   l-0.4869-0.7748c-2.0496-3.26-3.1321-7.028-3.1305-10.8969c0.0044-11.2894,9.19-20.474,20.4842-20.474   c5.469,0.0017,10.6101,2.1344,14.476,6.0047c3.8658,3.8703,5.9936,9.0148,5.9914,14.4859   C49.4248,39.4307,40.2395,48.6163,28.9537,48.6163z"/><path class="st0" d="M40.1851,33.281c-0.6155-0.3081-3.6419-1.797-4.2061-2.0026c-0.5642-0.2054-0.9746-0.3081-1.3849,0.3081   c-0.4103,0.6161-1.59,2.0027-1.9491,2.4136c-0.359,0.4106-0.7182,0.4623-1.3336,0.1539c-0.6155-0.3081-2.5989-0.958-4.95-3.0551   c-1.83-1.6323-3.0653-3.6479-3.4245-4.2643c-0.359-0.6161-0.0382-0.9492,0.27-1.2562c0.2769-0.2759,0.6156-0.7189,0.9234-1.0784   c0.3077-0.3593,0.4103-0.6163,0.6155-1.0268c0.2052-0.4109,0.1027-0.7704-0.0513-1.0784   c-0.1539-0.3081-1.3849-3.3379-1.8978-4.5706c-0.4998-1.2001-1.0072-1.0375-1.3851-1.0566   c-0.3585-0.0179-0.7694-0.0216-1.1797-0.0216s-1.0773,0.1541-1.6414,0.7702c-0.5642,0.6163-2.1545,2.1056-2.1545,5.1351   c0,3.0299,2.2057,5.9569,2.5135,6.3676c0.3077,0.411,4.3405,6.6282,10.5153,9.2945c1.4686,0.6343,2.6152,1.013,3.5091,1.2966   c1.4746,0.4686,2.8165,0.4024,3.8771,0.2439c1.1827-0.1767,3.6419-1.489,4.1548-2.9267c0.513-1.438,0.513-2.6706,0.359-2.9272   C41.211,33.7433,40.8006,33.5892,40.1851,33.281z"/></g>
                                </svg>
                            </div>
                            <div>
                                <span style="color: #ffffff; padding: 0; font-size: 12px;">Whatsapp</span>
                            </div>
                        </div>
                        <div style="display: none; text-align: center; height: auto; padding: 5px 0px;" class="social_media_handle converse_btn twilio_inactive_btn rounded" data_name="telegram" title="Send telegram message">
                            <input style="display:none" data_name="telegram_recipient" type="hidden">
                            <div style="display: flex; justify-content: center; rounded">
                                <svg enable-background="new 0 0 32 32" style="width: 28px; height: auto;" width="44" height="44"  version="1.1" viewBox="0 0 32 32" stroke="#ffffff" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g id="telegram"><g><path d="M24.687,30.163c-0.402,0-0.843-0.132-1.32-0.395l-10.803-7.976c-0.121-0.089-0.195-0.228-0.203-0.378    c-0.007-0.15,0.053-0.295,0.165-0.396L25.322,9.503c0.205-0.185,0.521-0.169,0.706,0.037c0.185,0.205,0.168,0.521-0.037,0.706    l-12.34,11.106l10.254,7.576c0.271,0.145,0.729,0.329,1.055,0.178c0.332-0.152,0.496-0.637,0.576-1.017l4.375-20.617    c0.17-0.681,0.088-1.229-0.215-1.481c-0.231-0.192-0.575-0.206-0.947-0.038L3.033,15.871C2.244,16.188,1.996,16.514,2,16.622    c0.003,0.071,0.173,0.267,0.68,0.422l6.375,1.99l6.999-4.416c0.234-0.146,0.542-0.077,0.689,0.156    c0.147,0.233,0.078,0.542-0.156,0.689l-7.194,4.539C9.269,20.08,9.116,20.1,8.977,20.057l-6.592-2.058    c-1.17-0.358-1.37-0.99-1.384-1.335c-0.02-0.473,0.253-1.157,1.667-1.723l25.695-9.908c0.697-0.318,1.445-0.25,1.974,0.191    c0.613,0.511,0.813,1.413,0.549,2.474l-4.371,20.598c-0.184,0.878-0.566,1.457-1.137,1.719    C25.163,30.114,24.933,30.163,24.687,30.163z" fill="#263238"/></g><path d="M24.687,30.163c-0.402,0-0.843-0.132-1.32-0.395l-6.72-4.959c-0.222-0.164-0.27-0.478-0.105-0.699   c0.164-0.222,0.478-0.27,0.699-0.105l6.664,4.923c0.271,0.145,0.729,0.329,1.055,0.178c0.332-0.152,0.496-0.637,0.576-1.017   l4.375-20.617c0.17-0.681,0.088-1.229-0.215-1.481c-0.231-0.192-0.575-0.206-0.947-0.038L3.033,15.871   C2.244,16.188,1.996,16.514,2,16.622c0.003,0.071,0.173,0.267,0.68,0.422l6.594,2.058c0.158,0.049,0.281,0.174,0.33,0.332   l2.267,7.461c0.061,0.167,0.108,0.333,0.149,0.477c0.032,0.114,0.072,0.256,0.099,0.298c-0.004-0.005,0.076,0.019,0.289,0.02   c0.447,0,0.617-0.167,0.957-0.498l1.66-1.614c0.198-0.194,0.514-0.188,0.707,0.01c0.192,0.198,0.188,0.515-0.01,0.707L14.09,27.88   c-0.402,0.393-0.828,0.809-1.682,0.809c-0.98,0-1.178-0.434-1.351-1.046c-0.035-0.124-0.075-0.267-0.135-0.432l-2.198-7.233   l-6.339-1.979c-1.17-0.358-1.37-0.99-1.384-1.335c-0.02-0.473,0.253-1.157,1.667-1.723l25.695-9.908   c0.697-0.318,1.445-0.25,1.974,0.191c0.613,0.511,0.813,1.413,0.549,2.474l-4.371,20.598c-0.184,0.878-0.566,1.457-1.137,1.719   C25.163,30.114,24.933,30.163,24.687,30.163z" fill="#263238"/><g><g><g><g><g><g><path d="M18.5,14c0,0.275-0.225,0.5-0.5,0.5l0,0c-0.275,0-0.5-0.225-0.5-0.5l0,0c0-0.275,0.225-0.5,0.5-0.5         l0,0C18.275,13.5,18.5,13.725,18.5,14L18.5,14z" fill="#263238"/></g></g></g></g></g></g></g></svg>
                            </div>
                            <div>
                                <span style="color: #ffffff; padding: 0; font-size: 12px;">Telegram</span>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>`,
    "feedback": `<div blocks_is="engage" active_block_type="feedback" id="feedback_block"  class="editor_target_element active_editor_target_element"
            style="border-radius: 3px; background: #ffffff">
            <div class="card_block_cover" style="min-width: 290px; background: transparent; width: 100%; padding: 15px; pointer-events: none;">
                <div class="card_block_title"
                    style="margin: 0px 0px 11px; color: inherit; padding: 0px; padding-left: 3px; line-height: normal; font-size: 15px;">Oh sorry, We are not available right now? kindly leave a message.</div>
                <form class="form card_block_form" style="width: 100%; margin: 0px auto;">
                    <div class="social_grid">
                        <div onclick="feedbackVideoRecord()"
                            style="display: block; text-align: center; height: auto; padding: 5px 0px;"
                            class="social_media_handle bg-black" data_name="video"
                            title="Send video feedback">
                            <div style="display: flex; justify-content: center;">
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
                            class="social_media_handle bg-black" data_name="audio" title="Send audio feedback">
                            <div style="display: flex; justify-content: center;">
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
                            class="social_media_handle bg-black" data_name="text" title="Send text feedback">
                            <div style="display: flex; justify-content: center;">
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
        </div>`
}

const cardElements = {
    "coffee": `<div blocks_is="card" active_block_type="coffee" class="editor_target_element active_editor_target_element">
        <div class="card_block_cover" style="background: #ffdd00; color: #0d0c23; pointer-events: none;">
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
    </div>`,

    "twitter": `<div blocks_is="card" active_block_type="twitter" class="editor_target_element active_editor_target_element">
        <div class="card_block_cover" style="background: #ffffff; color: #2c313f; pointer-events: none;">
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
                    <svg class="svg-inline--fa fa-x-twitter pt-1 text-black" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="x-twitter" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path class="" fill="currentColor" d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"></path></svg>
                </div>
            </div>
            <div class="card_block_title" style="margin-top: 7px; padding:0px; padding-bottom: 3px; color: inherit">If major Dogecoin holders sell most of their coins, it will get my full support. Too much concentration is the only real issue imo.</div>
            <div style="display: flex; justify-content: flex-end;">
                <div class="card_block_date" style="color: inherit; font-size: 12px; padding: 7px 6px 4px">02-03-2021 06:29:03</div>
            </div>
        </div>
    </div>`,

    "youtube": `<div blocks_is="card" active_block_type="youtube" class="editor_target_element active_editor_target_element">
        <div class="card_block_cover" style="background: #ffffff; color: #2c313f; padding: 0px; pointer-events: none;">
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
    </div>`,

    "patreon": `<div blocks_is="card" active_block_type="patreon" class="editor_target_element active_editor_target_element">
        <div class="card_block_cover" style="background: #ec1e26; color: #ffffff; pointer-events: none;">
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
    </div>`,

    "paypal": `<div blocks_is="card" active_block_type="paypal" class="editor_target_element active_editor_target_element">
        <div class="card_block_cover" style="background: #095ecc; color: #ffffff; pointer-events: none;">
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
    </div>`,

    "soundcloud": `<div blocks_is="card" active_block_type="soundcloud" class="editor_target_element active_editor_target_element">
        <div class="card_block_cover" style="background: #ffffff; color: #2c313f; width: 100%; pointer-events: none;">
            <iframe 
            class="embed-responsive-item-soundcloud" 
            scrolling="no" 
            frameborder="no"
            width="100%" 
            height="160" 
            allowfullscreen
            src="https://w.soundcloud.com/player/?url=https://soundcloud.com/metroboomin/creepin&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true"></iframe>
        </div>
    </div>`,

    "blog": `<div blocks_is="card" active_block_type="blog" class="editor_target_element active_editor_target_element">
        <div class="card_block_cover" style="background: #ffffff; color: #2c313f; pointer-events: none;">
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
    </div>`,

    "website": `<div blocks_is="card" active_block_type="website" class="editor_target_element active_editor_target_element">
        <div class="card_block_cover" style="background: #ffffff; color: #2c313f; pointer-events: none;">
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
    </div>`,

    "amazon": `<div blocks_is="card" active_block_type="amazon" class="editor_target_element active_editor_target_element">
        <div class="card_block_cover" style="background: #7963a6; color: #ffffff; pointer-events: none;">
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
    </div>`,

    "shopify": `<div blocks_is="card" active_block_type="shopify" class="editor_target_element active_editor_target_element">
        <div class="card_block_cover" style="background: #7963a6; color: #ffffff; pointer-events: none;">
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
    </div>`
}

function getBrickElement(label){
    for (const [key, value] of Object.entries(brickElements)) {
        if(key === label.toLowerCase())
            return value;
    }
}

function getEngageElement(label){
    for (const [key, value] of Object.entries(engageElements)) {
        if(label === 'Contact us' && key === 'contact_us')
            return value;
        else if(label === 'Request Callback' && key === 'callback')
            return value;
        else if(label === 'Social media' && key === 'social')
            return value;
        else if(label === 'Open chat widget' && key === 'chat')
            return value;
        else if(key === label.toLowerCase())
            return value;
    }
}

function getCardElement(label){
    for (const [key, value] of Object.entries(cardElements)) {
        if(label === 'X (Tweets)' && key === 'twitter')
            return value;
        else if(label === 'Shopify Store' && key === 'shopify')
            return value;
        else if(label === 'Buy me a coffee' && key === 'coffee')
            return value;
        else if(key === label.toLowerCase())
            return value;
    }
}

export default {
    getBrickElement,
    getEngageElement,
    getCardElement
}